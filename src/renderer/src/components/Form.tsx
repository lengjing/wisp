import React from 'react';
import './Form.css';

interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  children: React.ReactNode;
  className?: string;
}

interface FormItemProps {
  children: React.ReactNode;
  label?: string;
  className?: string;
}

interface FormActionsProps {
  children: React.ReactNode;
  className?: string;
}

const Form: React.FC<FormProps> & {
  Item: React.FC<FormItemProps>;
  Actions: React.FC<FormActionsProps>;
} = ({ children, className = '', ...props }) => {
  const baseClasses = `vs-form`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <form className={combinedClasses} {...props}>
      {children}
    </form>
  );
};

const FormItem: React.FC<FormItemProps> = ({ children, label, className = '' }) => {
  const baseClasses = `vs-form-item`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div className={combinedClasses}>
      {label && <label className="vs-form-label">{label}</label>}
      <div className="vs-form-control">{children}</div>
    </div>
  );
};

const FormActions: React.FC<FormActionsProps> = ({ children, className = '' }) => {
  const baseClasses = `vs-form-actions`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div className={combinedClasses}>
      {children}
    </div>
  );
};

Form.Item = FormItem;
Form.Actions = FormActions;

export default Form;
