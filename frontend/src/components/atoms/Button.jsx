import React from 'react';
import PropTypes from 'prop-types';

/**
 * @component Button
 * @description Premium button component with multiple variants for enterprise UI.
 * 
 * VISUAL PSYCHOLOGY:
 * - Pill-shaped (border-radius: 28px) = modern, approachable authority
 * - Generous padding = confidence, premium feel
 * - Smooth transitions = professional responsiveness
 * - Clear focus states = accessibility + enterprise standards
 * 
 * INTERACTION GUIDELINES:
 * State hierarchy: Default → Hover → Active → Focus → Disabled
 * - Hover: Darkens background, subtle shadow increase
 * - Active: Darker background, compressed shadow (tactile feedback)
 * - Focus: Ring outline around button (keyboard navigation)
 * - Disabled: Reduced opacity (non-interactive signal)
 */
const Button = React.forwardRef(({
  variant = 'primary',      // primary | secondary | tertiary | danger
  size = 'md',              // sm | md | lg
  children,
  className = '',
  disabled = false,
  type = 'button',
  onClick,
  title,
  icon: Icon = null,
  iconPosition = 'left',    // left | right
  loading = false,
  ...props
}, ref) => {
  // Size classes mapping
  const sizeClasses = {
    sm: 'px-4 py-1.5 text-body-sm font-medium',
    md: 'px-6 py-2.5 text-body-md font-semibold',
    lg: 'px-8 py-3 text-body-md font-semibold',
  };

  // Variant classes mapping
  const variantClasses = {
    primary: 'bg-primary-500 text-white shadow-base hover:bg-primary-600 active:bg-primary-700 focus:ring-primary-300',
    secondary: 'bg-neutral-100 text-neutral-800 border border-neutral-300 shadow-sm hover:bg-neutral-200 active:bg-neutral-300 focus:ring-neutral-400',
    tertiary: 'text-primary-600 hover:bg-primary-50 active:bg-primary-100 focus:ring-primary-300',
    danger: 'bg-error-500 text-white shadow-base hover:bg-error-600 active:bg-error-700 focus:ring-error-300',
  };

  const baseClasses = `
    relative inline-flex items-center justify-center
    rounded-pill font-semibold
    transition-all duration-fast ease-smooth
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    whitespace-nowrap
  `;

  const computedClassName = `
    ${baseClasses}
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
    ${className}
  `;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      title={title}
      className={computedClassName}
      {...props}
    >
      {/* Icon Left */}
      {Icon && iconPosition === 'left' && (
        <Icon className={`w-4 h-4 ${children ? 'mr-2' : ''}`} />
      )}

      {/* Loading spinner */}
      {loading && (
        <span className="inline-block animate-spin mr-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
      )}

      {/* Text */}
      {children}

      {/* Icon Right */}
      {Icon && iconPosition === 'right' && (
        <Icon className={`w-4 h-4 ${children ? 'ml-2' : ''}`} />
      )}
    </button>
  );
});

Button.displayName = 'Button';

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'tertiary', 'danger']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  onClick: PropTypes.func,
  title: PropTypes.string,
  icon: PropTypes.elementType,
  iconPosition: PropTypes.oneOf(['left', 'right']),
  loading: PropTypes.bool,
};

export default Button;
