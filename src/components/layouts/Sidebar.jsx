import React from 'react';
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MessageSquareIcon } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { getNavItems } from '../../nav-items';
import { UserNav } from '@/components/navigation';
import { Logo } from '@/components/home/Logo';

export const Sidebar = ({ isCollapsed, onCollapsedChange }) => {
  const location = useLocation();

  return (
    <aside className={`${
      isCollapsed ? 'w-16' : 'w-64'
    } transition-all duration-300 border-r border-border md:backdrop-blur-sm md:bg-background/50 md:dark:bg-background/50 bg-background fixed md:relative z-30 h-full`}>
      <div className="flex flex-col h-full">
        <div className="p-4 pb-0">
          <div className="flex items-center justify-between mb-6">
            {!isCollapsed && (
              <Logo size="small" showSubtitle={true} />
            )}
            {isCollapsed && (
              <div className="flex items-center justify-center w-full">
                <span className="bg-gradient-to-r from-brand-blue to-brand-pink bg-clip-text text-transparent font-bold text-xl">P</span>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onCollapsedChange(!isCollapsed)}
              className="p-1 md:hover:bg-accent"
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 pb-0 space-y-3 flex flex-col">
          {getNavItems()
            .filter(item => {
              // Include all items except external ones, feedback, and Why Free
              const isExternal = item.external && item.to.includes('loom.com');
              const isFeedback = item.to.includes('feedback');
              const isWhyFree = item.title === 'Why Free?';
              return !isExternal && !isFeedback && !isWhyFree;
            })
            .map((item) => {
              const isActive = location.pathname === `/app/${item.to}`;
              let Component = item.disabled ? 'div' : Link;
              let componentProps = item.disabled ? {} : {
                to: item.to.startsWith('/') ? item.to : `/app/${item.to}`
              };

              return (
                <Component
                  key={item.to}
                  {...componentProps}
                  className={`group w-full ${item.disabled ? 'cursor-not-allowed' : ''}`}
                >
                  <Button
                    variant="ghost"
                    className={`w-full group relative overflow-hidden transition-all duration-300 h-11
                      ${isActive
                        ? 'bg-gradient-to-r from-brand-blue/10 to-brand-pink/10 text-brand-blue hover:from-brand-blue/15 hover:to-brand-pink/15 dark:from-brand-blue/20 dark:to-brand-pink/20 dark:hover:from-brand-blue/25 dark:hover:to-brand-pink/25 border-l-2 border-brand-blue'
                        : 'hover:bg-brand-blue/5 dark:hover:bg-brand-blue/10'}
                      ${item.disabled ? 'opacity-80' : ''}
                      ${isCollapsed ? 'px-0 justify-center' : 'justify-start pl-3'}`}
                    disabled={item.disabled}
                  >
                    <span className={`relative z-10 flex items-center ${isCollapsed ? 'justify-center' : ''}`}>
                      <span className={`text-brand-blue ${isCollapsed ? 'mr-0' : 'mr-3'}`}>
                        {item.icon}
                      </span>
                      {!isCollapsed && <span className="font-medium text-foreground text-base">{item.title}</span>}
                    </span>
                  </Button>
                </Component>
              );
            })}

          {/* Bottom Links */}
          <div className="border-t border-border mt-auto pt-3">
            <UserNav isCollapsed={isCollapsed} />
          </div>
        </nav>
      </div>
    </aside>
  );
};
