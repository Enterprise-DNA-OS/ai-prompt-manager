import React from 'react';
import { AlertCircle, RefreshCw, Inbox } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * PageLoader - Full-screen spinner with optional message
 * Used for initial page loads or critical data fetching
 */
export const PageLoader = ({ message = 'Loading...' }) => (
  <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-primary/10 z-50">
    <div className="flex flex-col items-center gap-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      {message && (
        <p className="text-muted-foreground text-center text-sm">
          {message}
        </p>
      )}
    </div>
  </div>
);

/**
 * SectionLoader - Half-height spinner for section loading states
 * Used within page sections without blocking the entire page
 */
export const SectionLoader = ({ message = 'Loading...', height = 'h-64' }) => (
  <div className={`flex flex-col items-center justify-center ${height} w-full`}>
    <div className="flex flex-col items-center gap-3">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      {message && (
        <p className="text-muted-foreground text-sm">
          {message}
        </p>
      )}
    </div>
  </div>
);

/**
 * ErrorState - Error display with optional retry button
 * Used when data fetching fails or errors occur
 */
export const ErrorState = ({
  title = 'Something went wrong',
  message = 'An error occurred. Please try again.',
  onRetry,
  error
}) => (
  <div className="flex flex-col items-center justify-center py-12 px-4">
    <div className="flex flex-col items-center gap-4 text-center max-w-md">
      <div className="p-3 rounded-full bg-destructive/10">
        <AlertCircle className="h-8 w-8 text-destructive" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-2">
          {message}
        </p>
        {error && (
          <p className="text-xs text-destructive font-mono mt-2 p-2 bg-destructive/10 rounded">
            {error}
          </p>
        )}
      </div>
      {onRetry && (
        <Button
          onClick={onRetry}
          variant="outline"
          className="mt-4 hover:bg-primary/10 hover:text-primary transition-colors"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Try Again
        </Button>
      )}
    </div>
  </div>
);

/**
 * EmptyState - Empty state display with icon, title, message, and optional action
 * Used when there is no data to display
 */
export const EmptyState = ({
  icon: Icon = Inbox,
  title = 'No data available',
  message = 'There is nothing to display here yet.',
  action,
  actionLabel = 'Create',
  onAction
}) => (
  <div className="flex flex-col items-center justify-center py-12 px-4">
    <div className="flex flex-col items-center gap-4 text-center max-w-md">
      <div className="p-4 rounded-full bg-primary/10">
        <Icon className="h-8 w-8 text-primary" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm">
          {message}
        </p>
      </div>
      {onAction && (
        <Button
          onClick={onAction}
          className="mt-4 bg-primary hover:bg-primary/90 transition-colors"
        >
          {actionLabel}
        </Button>
      )}
      {action && (
        <div className="mt-4">
          {action}
        </div>
      )}
    </div>
  </div>
);
