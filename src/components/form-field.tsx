import { useId, type ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type FieldProps = { label: string; value: string | number; onChange: (value: string) => void; type?: string; required?: boolean; error?: string; placeholder?: string; min?: number; max?: number; step?: string; multiline?: boolean; children?: ReactNode; className?: string };
export function FormField({ label, value, onChange, type = "text", required, error, placeholder, min, max, step, multiline, children, className = "" }: FieldProps) {
  const id = useId();
  const props = { id, value, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => onChange(e.target.value), required, placeholder, "aria-invalid": Boolean(error), "aria-describedby": error ? `${id}-error` : undefined };
  return <div className={`min-w-0 space-y-1.5 ${className}`}>
    <label htmlFor={id} className="block text-sm font-medium">{label}{required && <span className="ml-1 text-destructive">*</span>}</label>
    {children ? <select {...props} className="h-10 w-full min-w-0 rounded-md border border-input bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring">{children}</select> : multiline ? <Textarea {...props} className="min-h-24 bg-card" /> : <Input {...props} type={type} min={min} max={max} step={step} className="h-10 bg-card" />}
    {error && <p id={`${id}-error`} role="alert" className="text-xs text-destructive">{error}</p>}
  </div>;
}