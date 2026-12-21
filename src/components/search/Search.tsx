import './Search.css';
import loupeIcon from './assets/loupe.svg';
import type { ChangeEvent, SubmitEvent } from 'react';

export type Props = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: VoidFunction;
};

export function Search({ value, onChange, onSubmit }: Props) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        className="search-input"
        value={value}
        onChange={handleChange}
        type="text"
        name="search"
        placeholder="Enter search term..."
        aria-label="Search query"
      />
      <button className="search-button" aria-label="search items" type="submit">
        <img className="search-icon" src={loupeIcon} alt="search" width="25" height="25" />
      </button>
    </form>
  );
}
