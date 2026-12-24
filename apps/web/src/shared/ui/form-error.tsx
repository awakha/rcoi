/** Ошибка, которая относится ко всей форме, а не к одному полю */
export function FormError({ message }: { message?: string }) {
  return (
    <p role="alert" className="font-semibold text-alert empty:hidden">
      {message}
    </p>
  );
}
