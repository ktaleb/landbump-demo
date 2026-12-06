import { Component } from 'react';

type Props = { label: string };

export class LegacyInput extends Component<Props> {
  field: HTMLInputElement | null = null;

  focus = () => {
    this.field?.focus();
  };

  render() {
    return (
      <label>
        {this.props.label}
        <input
          ref={(el) => {
            this.field = el;
          }}
        />
        <button type="button" onClick={this.focus}>
          Edit {this.props.label.toLowerCase()}
        </button>
      </label>
    );
  }
}
