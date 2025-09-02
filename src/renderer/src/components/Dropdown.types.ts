export interface DropdownOption {
  value: string;
  label: string;
  shortcut?: string;
}

export interface DropdownProps {
  options: DropdownOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  placeholder?: string;
  showConfigureOption?: boolean;
  onConfigureClick?: () => void;
}
