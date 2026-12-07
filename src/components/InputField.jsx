import { useState, useId } from 'react';
import { EyeIcon } from './Icons';

export default function InputField({
  label,
  name,
  type = 'text',
  as = 'input',
  value,
  onChange,
  placeholder = '',
  error = '',
  hint = '',
  required = false,
  options = [],
  id,
  ...rest
}) {
  const generatedId = useId();
  const fieldId = id || `${name || 'field'}-${generatedId}`;
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';
  const effectiveType = isPassword && showPassword ? 'text' : type;

  return (
    <div className="form-group">
      {label && (
        <label htmlFor={fieldId} className="form-label">
          {label}
          {required && <span className="form-required">*</span>}
        </label>
      )}

      <div className="input-wrapper">
        {as === 'select' ? (
          <select
            id={fieldId}
            name={name}
            value={value}
            onChange={onChange}
            className={`form-control ${error ? 'has-error' : ''}`}
            aria-invalid={Boolean(error)}
            {...rest}
          >
            {options.map((opt) => {
              const optVal = typeof opt === 'object' ? opt.value : opt;
              const optLabel = typeof opt === 'object' ? opt.label : opt;
              return (
                <option key={optVal} value={optVal}>
                  {optLabel}
                </option>
              );
            })}
          </select>
        ) : as === 'textarea' ? (
          <textarea
            id={fieldId}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`form-control ${error ? 'has-error' : ''}`}
            aria-invalid={Boolean(error)}
            {...rest}
          />
        ) : (
          <input
            id={fieldId}
            name={name}
            type={effectiveType}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`form-control ${error ? 'has-error' : ''} ${isPassword ? 'with-toggle' : ''}`}
            aria-invalid={Boolean(error)}
            {...rest}
          />
        )}

        {isPassword && (
          <button
            type="button"
            className="password-toggle-btn"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            <EyeIcon off={showPassword} />
          </button>
        )}
      </div>

      {error && (
        <span className="form-error" role="alert">
          {error}
        </span>
      )}
      {!error && hint && <span className="form-hint">{hint}</span>}
    </div>
  );
}
