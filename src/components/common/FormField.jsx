import { useLanguage } from '../../context/LanguageContext';

export default function FormField({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  required = false,
  error = '',
  helperText = '',
  multiline = false,
  rows = 4,
  disabled = false,
  autoComplete,
  maxLength,
}) {
  const { lang } = useLanguage();
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;
  const describedBy = [error ? errorId : null, helperText ? helperId : null]
    .filter(Boolean)
    .join(' ');

  const sharedInputClasses = `w-full rounded-xl border bg-white px-4 py-3 text-base text-[#252A24] placeholder:text-[#252A24]/50 transition-colors focus:outline-none focus:ring-2 ${
    error
      ? 'border-red-700 focus:border-red-700 focus:ring-red-700/20'
      : 'border-[#224229]/25 focus:border-[#224229] focus:ring-[#224229]/20'
  } disabled:bg-[#F8F4E3] disabled:opacity-70`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-[#252A24]">
        {label}
        {required ? (
          <span className="ml-1 text-[#FF6F61]" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-[#252A24]/65">
            {lang === 'ta' ? '(விருப்பத்திற்குரியது)' : '(Optional)'}
          </span>
        )}
      </label>

      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className={`${sharedInputClasses} resize-y min-h-[120px]`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className={sharedInputClasses}
        />
      )}

      {helperText && !error ? (
        <p id={helperId} className="text-xs text-[#252A24]/70">
          {helperText}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
