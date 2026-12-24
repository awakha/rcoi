import { notFound } from 'next/navigation';

/** Любой незнакомый адрес: меню и подвал остаются на месте */
export default function MissingPage() {
  notFound();
}
