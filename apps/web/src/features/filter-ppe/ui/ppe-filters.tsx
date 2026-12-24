import { EXAM_LABELS, EXAMS, type Municipality } from '@rcoi/contracts';
import { Checkbox, FilterGroup, SelectField } from '@/shared/ui';
import type { PpeFilter } from '../lib/filter';

const EXAM_OPTIONS = [
  { value: 'ALL', label: 'Все' },
  ...EXAMS.map((value) => ({ value, label: EXAM_LABELS[value] })),
] as const;

interface PpeFiltersProps {
  municipalities: readonly Municipality[];
  filter: PpeFilter;
  onChange: (changes: Partial<PpeFilter>) => void;
}

export function PpeFilters({ municipalities, filter, onChange }: PpeFiltersProps) {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <SelectField
        label="Город или район"
        value={filter.areaId ?? ''}
        onChange={({ target }) => onChange({ areaId: Number(target.value) || null })}
        className="flex-[1_1_16rem]"
      >
        <option value="">Вся республика</option>
        {municipalities.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </SelectField>
      <FilterGroup
        label="Экзамен"
        options={EXAM_OPTIONS}
        value={filter.exam ?? 'ALL'}
        onChange={(value) => onChange({ exam: value === 'ALL' ? null : value })}
        className="[&_button]:min-h-12 [&_button]:px-4"
      />
      <Checkbox
        checked={filter.accessibleOnly}
        onChange={({ target }) => onChange({ accessibleOnly: target.checked })}
        className="min-h-12"
      >
        Условия для ОВЗ
      </Checkbox>
    </div>
  );
}
