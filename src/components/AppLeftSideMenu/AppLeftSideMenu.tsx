import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './AppLeftSideMenu.css';
import { AppIcon } from '../AppIcon';
import type { AppLeftSideMenuProps, MenuItem, MenuNode } from './types';
import { isMenuGroup } from './types';

let idCounter = 0;
const genId = () => `menu-node-${++idCounter}`;

interface FlatActiveCandidate { id: string; to?: string; href?: string; }

export const AppLeftSideMenu: React.FC<AppLeftSideMenuProps> = ({
  menuItems,
  activeId,
  currentPath,
  onSelect,
  onToggle,
  defaultExpandedIds = [],
  expandedIds,
  width = 240,
  collapsedWidth = 64,
  collapsed: controlledCollapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  fullHeight = true,
  className = '',
  style,
  renderLink,
  showExpandIcons = true,
  ariaLabel = 'Left navigation',
}) => {
  // ------- Collapsed state -------
  const isCollapsedControlled = controlledCollapsed !== undefined;
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const collapsed = isCollapsedControlled ? !!controlledCollapsed : internalCollapsed;

  const setCollapsed = useCallback((next: boolean) => {
    if (!isCollapsedControlled) setInternalCollapsed(next);
    onCollapsedChange?.(next);
  }, [isCollapsedControlled, onCollapsedChange]);

  const toggleCollapsed = () => setCollapsed(!collapsed);

  // ------- Normalize menu tree & generate ids -------
  const normalized = useMemo(() => {
    const assignIds = (nodes: MenuNode[]): MenuNode[] => nodes.map(n => {
      if (!n.id) n.id = genId();
      if ('children' in n && n.children) n.children = assignIds(n.children);
      return n;
    });
    // Clone to avoid side-effects; deep copy only where needed
    return assignIds(menuItems.map(node => ({ ...node })));
  }, [menuItems]);

  // ------- Active detection -------
  const flatCandidates: FlatActiveCandidate[] = useMemo(() => {
    const arr: FlatActiveCandidate[] = [];
    const walk = (nodes: MenuNode[]) => nodes.forEach(n => {
      if (!isMenuGroup(n)) {
        arr.push({ id: n.id!, to: n.to, href: n.href });
      }
      if (n.children) walk(n.children);
    });
    walk(normalized);
    return arr;
  }, [normalized]);

  const autoActiveId = useMemo(() => {
    if (activeId) return activeId;
    if (!currentPath) return undefined;
    const match = flatCandidates.find(c => c.to === currentPath || c.href === currentPath);
    return match?.id;
  }, [activeId, currentPath, flatCandidates]);

  // ------- Expansion state (groups & nested menus) -------
  const isExpandedControlled = expandedIds !== undefined;
  const [internalExpanded, setInternalExpanded] = useState<Set<string>>(new Set(defaultExpandedIds));

  // Auto expand path to active node (only first time unless controlled)
  const activatedRef = useRef(false);
  useEffect(() => {
    if (!autoActiveId || isExpandedControlled || activatedRef.current) return;
    // Expand all parent chains
    const parents: string[] = [];
    const findParents = (nodes: MenuNode[], stack: string[]) => {
      for (const n of nodes) {
        const newStack = [...stack, n.id!];
        if (n.id === autoActiveId) { parents.push(...stack); return true; }
        if (n.children && findParents(n.children, newStack)) { parents.push(...stack); return true; }
      }
      return false;
    };
    findParents(normalized, []);
    if (parents.length) {
      setInternalExpanded(prev => new Set([...prev, ...parents]));
    }
    activatedRef.current = true;
  }, [autoActiveId, isExpandedControlled, normalized]);

  const expandedSet = useMemo(() => isExpandedControlled ? new Set(expandedIds) : internalExpanded, [isExpandedControlled, expandedIds, internalExpanded]);

  const toggleNode = useCallback((id: string) => {
    if (isExpandedControlled) {
      const nowExpanded = expandedSet.has(id);
      onToggle?.(id, !nowExpanded);
      return;
    }
    setInternalExpanded(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      onToggle?.(id, next.has(id));
      return next;
    });
  }, [expandedSet, isExpandedControlled, onToggle]);

  const handleSelect = (item: MenuItem) => {
    item.onClick?.();
    onSelect?.(item);
  };

  // ------- Rendering helpers -------
  interface RenderCtx { depth: number; }

  const renderItemContent = (item: MenuItem, depth: number) => (
    <div className="app-left-menu__item-inner" style={{ '--_depth': depth } as React.CSSProperties}>
      {item.icon && <span className="app-left-menu__icon"><AppIcon icon={item.icon} size={18} /></span>}
      {!collapsed && <span className="app-left-menu__label" title={item.label}>{item.label}</span>}
    </div>
  );

  const renderItem = (item: MenuItem, ctx: RenderCtx) => {
    const active = item.id === autoActiveId;
    const hasChildren = !!item.children?.length;
    const isExpanded = hasChildren && expandedSet.has(item.id!);

    const baseClass = [
      'app-left-menu__item',
      active && 'is-active',
      item.disabled && 'is-disabled',
      hasChildren && 'has-children',
      isExpanded && 'is-expanded',
    ].filter(Boolean).join(' ');

    const click = () => {
      if (item.disabled) return;
      if (hasChildren) toggleNode(item.id!);
      else handleSelect(item);
    };

    // Link rendering strategy
    const content = renderItemContent(item, ctx.depth);
    let rendered: React.ReactNode;
    if (!collapsed && !hasChildren && (item.to || item.href) && renderLink) {
      rendered = renderLink(item, content, { className: baseClass, onClick: click });
    } else if (!collapsed && !hasChildren && item.href) {
      rendered = (
        <a href={item.href} className={baseClass} onClick={click} aria-current={active ? 'page' : undefined}>
          {content}
        </a>
      );
    } else {
      rendered = (
        <button
          type="button"
          className={baseClass}
          onClick={click}
          aria-expanded={hasChildren ? isExpanded : undefined}
          aria-current={active ? 'page' : undefined}
          disabled={item.disabled}
        >
          {content}
          {showExpandIcons && hasChildren && !collapsed && (
            <span className="app-left-menu__expand-icon">
              <AppIcon icon={isExpanded ? 'chevron-up' : 'chevron-down'} size={16} />
            </span>
          )}
        </button>
      );
    }

    return (
      <li key={item.id} className="app-left-menu__node-wrapper">
        {rendered}
        {hasChildren && isExpanded && !collapsed && (
          <ul className="app-left-menu__sub" role="group">
            {item.children!.map(child => renderItem(child, { depth: ctx.depth + 1 }))}
          </ul>
        )}
      </li>
    );
  };

  const renderGroup = (group: MenuNode, ctx: RenderCtx) => {
    if (!isMenuGroup(group)) return renderItem(group as MenuItem, ctx);
    const gid = group.id!;
    const isExpanded = expandedSet.has(gid);
    const headerClass = [
      'app-left-menu__group-header',
      isExpanded && 'is-expanded'
    ].filter(Boolean).join(' ');

    const toggle = () => toggleNode(gid);

    return (
      <li key={gid} className="app-left-menu__group">
        <button type="button" className={headerClass} onClick={toggle} aria-expanded={isExpanded}>
          {group.icon && <span className="app-left-menu__icon"><AppIcon icon={group.icon} size={18} /></span>}
          {!collapsed && <span className="app-left-menu__label" title={group.label}>{group.label}</span>}
          {showExpandIcons && !collapsed && (
            <span className="app-left-menu__expand-icon">
              <AppIcon icon={isExpanded ? 'chevron-up' : 'chevron-down'} size={16} />
            </span>
          )}
        </button>
        {isExpanded && group.children && !collapsed && (
          <ul className="app-left-menu__sub" role="group">
            {group.children.map(ch => renderItem(ch, { depth: ctx.depth + 1 }))}
          </ul>
        )}
      </li>
    );
  };

  const classes = [
    'app-left-menu',
    collapsed && 'is-collapsed',
    className,
  ].filter(Boolean).join(' ');

  return (
    <nav
      className={classes}
      aria-label={ariaLabel}
      style={{ '--app-left-menu-width': `${width}px`, '--app-left-menu-collapsed-width': `${collapsedWidth}px`, ...style } as React.CSSProperties}
    >
      <div className="app-left-menu__inner" style={{ height: fullHeight ? '100%' : undefined }}>
        <ul className="app-left-menu__list" role="tree">
          {normalized.map(node => renderGroup(node, { depth: 0 }))}
        </ul>
      </div>
      <div className="app-left-menu__collapse-bar">
        <button type="button" className="app-left-menu__collapse-btn" onClick={toggleCollapsed} aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}>
          <AppIcon icon={collapsed ? 'chevron-right' : 'chevron-left'} size={18} />
        </button>
      </div>
    </nav>
  );
};

export default AppLeftSideMenu;
