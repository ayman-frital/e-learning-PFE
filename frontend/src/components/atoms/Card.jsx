import React from 'react';
import PropTypes from 'prop-types';

/**
 * @component Card
 * @description Premium card component for dashboards and content grouping.
 * 
 * VISUAL PSYCHOLOGY:
 * - Radius 12px = approachable yet professional (not overly rounded, not rigid)
 * - Subtle shadows (sm/md) = clear depth without aggression
 * - Border: thin, light neutral = defined but not harsh
 * - Interactive variants lift on hover = engagement feedback
 * 
 * INTERACTION GUIDELINES:
 * - Static cards: fixed shadow, no hover changes
 * - Interactive cards: lift on hover, border color highlights
 * - Dashboard cards: consistent spacing, aligned grids
 */
const Card = React.forwardRef(({
  children,
  className = '',
  variant = 'default',      // default | elevated | interactive | dashboard
  padding = 'md',           // sm | md | lg
  hoverable = false,
  onClick = null,
  title = null,
  footer = null,
  ...props
}, ref) => {
  // Padding variants
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  // Variant styling
  const variantClasses = {
    default: 'bg-white border border-neutral-200 rounded-md shadow-sm',
    elevated: 'bg-white border border-neutral-200 rounded-md shadow-md',
    interactive: 'bg-white border border-neutral-200 rounded-md shadow-sm hover:shadow-lg hover:border-primary-200 cursor-pointer transition-all duration-fast',
    dashboard: 'bg-white border border-neutral-150 rounded-lg shadow-sm transition-all duration-base',
  };

  const baseClasses = `
    ${variantClasses[variant]}
    ${paddingClasses[padding]}
    ${hoverable && variant !== 'interactive' ? 'hover:shadow-md transition-shadow duration-fast' : ''}
    ${className}
  `;

  const cardContent = (
    <>
      {/* Card Title */}
      {title && (
        <div className="mb-4 pb-4 border-b border-neutral-200">
          <h3 className="text-heading-md font-semibold text-neutral-900">
            {title}
          </h3>
        </div>
      )}

      {/* Card Body */}
      <div className="flex-1">
        {children}
      </div>

      {/* Card Footer */}
      {footer && (
        <div className="mt-4 pt-4 border-t border-neutral-200">
          {footer}
        </div>
      )}
    </>
  );

  return onClick ? (
    <div
      ref={ref}
      onClick={onClick}
      className={baseClasses}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick(e);
        }
      }}
      {...props}
    >
      {cardContent}
    </div>
  ) : (
    <div
      ref={ref}
      className={baseClasses}
      {...props}
    >
      {cardContent}
    </div>
  );
});

Card.displayName = 'Card';

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'elevated', 'interactive', 'dashboard']),
  padding: PropTypes.oneOf(['sm', 'md', 'lg']),
  hoverable: PropTypes.bool,
  onClick: PropTypes.func,
  title: PropTypes.string,
  footer: PropTypes.node,
};

export default Card;
