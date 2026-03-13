import React, { forwardRef } from 'react';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

// We use forwardRef to let React Hook Form "hook" into the native input
const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
    ({ label, error, ...props }, ref) => {
        return (
            <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontWeight: 'bold' }}>{label}</label>
                <input
                    ref={ref}
                    {...props}
                    className={`input-field ${error ? 'input-error' : ''}`}
                    style={{ width: '100%', padding: '8px', borderRadius: '4px' }}
                />
                {error && (
                    <span style={{ color: 'red', fontSize: '0.8rem' }}>{error}</span>
                )}
            </div>
        );
    }
);

FormInput.displayName = 'FormInput';

export default FormInput;