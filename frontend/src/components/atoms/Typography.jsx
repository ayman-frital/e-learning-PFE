import React from 'react';
import PropTypes from 'prop-types';

/**
 * @component Typography System
 * @description Enterprise-grade typography components with strict hierarchy.
 * 
 * VISUAL PSYCHOLOGY:
 * - Display: Largest, highest authority (H1 for page titles)
 * - Heading: Clear visual separation, strong hierarchy
 * - Body: Highly readable, optimized line-height & letter-spacing
 * - Label: Uppercase subtle metadata (UI chrome)
 * 
 * HIERARCHY PRINCIPLE:
 * Only one "Heading XL" per page (main title)
 * Subordinate content uses progressive smaller headings
 * Body text should have 1.6 line-height for legibility
 */

const Heading = React.forwardRef(({
  level = 1,                // h1-h6
  variant = 'default',      // default | light | bold
  color = 'neutral-900',    // color class
  className = '',
  children,
  ...props
}, ref) => {
  const headingConfig = {
    1: { tag: 'h1', classes: 'text-display-lg' },
    2: { tag: 'h2', classes: 'text-heading-xl' },
    3: { tag: 'h3', classes: 'text-heading-lg' },
    4: { tag: 'h4', classes: 'text-heading-md' },
    5: { tag: 'h5', classes: 'text-heading-sm' },
    6: { tag: 'h6', classes: 'text-body-lg' },
  };

  const config = headingConfig[level] || headingConfig[1];
  const Tag = config.tag;

  const variantClasses = {
    default: 'font-bold',
    light: 'font-semibold',
    bold: 'font-extrabold',
  };

  const computedClassName = `
    ${config.classes}
    ${variantClasses[variant]}
    text-${color}
    ${className}
  `;

  return (
    <Tag ref={ref} className={computedClassName} {...props}>
      {children}
    </Tag>
  );
});

Heading.displayName = 'Heading';

Heading.propTypes = {
  level: PropTypes.oneOf([1, 2, 3, 4, 5, 6]),
  variant: PropTypes.oneOf(['default', 'light', 'bold']),
  color: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

/**
 * Body text component
 */
const Body = React.forwardRef(({
  size = 'md',              // sm | md | lg
  color = 'neutral-800',
  className = '',
  children,
  ...props
}, ref) => {
  const sizeClasses = {
    sm: 'text-body-sm',
    md: 'text-body-md',
    lg: 'text-body-lg',
  };

  const computedClassName = `
    ${sizeClasses[size]}
    text-${color}
    leading-relaxed
    ${className}
  `;

  return (
    <p ref={ref} className={computedClassName} {...props}>
      {children}
    </p>
  );
});

Body.displayName = 'Body';

Body.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  color: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

/**
 * Label component - uppercase, subtle UI metadata
 */
const Label = React.forwardRef(({
  size = 'md',              // sm | md | lg
  color = 'neutral-600',
  uppercase = true,
  className = '',
  children,
  ...props
}, ref) => {
  const sizeClasses = {
    sm: 'text-label-sm',
    md: 'text-label-md',
    lg: 'text-label-lg',
  };

  const computedClassName = `
    ${sizeClasses[size]}
    text-${color}
    font-semibold
    ${uppercase ? 'tracking-wider' : ''}
    ${className}
  `;

  return (
    <label ref={ref} className={computedClassName} {...props}>
      {children}
    </label>
  );
});

Label.displayName = 'Label';

Label.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  color: PropTypes.string,
  uppercase: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

/**
 * Caption - small descriptive text
 */
const Caption = React.forwardRef(({
  color = 'neutral-600',
  className = '',
  children,
  ...props
}, ref) => {
  return (
    <small
      ref={ref}
      className={`text-body-sm text-${color} ${className}`}
      {...props}
    >
      {children}
    </small>
  );
});

Caption.displayName = 'Caption';

Caption.propTypes = {
  color: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export { Heading, Body, Label, Caption };
