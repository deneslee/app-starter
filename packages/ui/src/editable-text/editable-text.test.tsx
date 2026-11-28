import { vi } from 'vite-plus/test';
import { render, screen, userEvent } from '../../test-utils';
import { EditableText } from './editable-text';

function setup(props: Partial<React.ComponentProps<typeof EditableText>> = {}) {
  const onSave = props.onSave ?? vi.fn().mockResolvedValue(undefined);
  const view = render(<EditableText label="Name" value="Old" onSave={onSave} {...props} />);
  return { onSave, view, user: userEvent.setup(), input: screen.getByLabelText('Name') };
}

describe('EditableText', () => {
  it('saves the draft on Enter', async () => {
    const { onSave, user, input } = setup();
    await user.clear(input);
    await user.type(input, 'New{Enter}');
    expect(onSave).toHaveBeenCalledWith('New');
  });

  it('disables Save until the value changes', async () => {
    const { user, input } = setup();
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();
    await user.type(input, '!');
    expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();
  });

  it('drops the draft on Escape', async () => {
    const { onSave, user, input } = setup();
    await user.type(input, ' draft{Escape}');
    expect(input).toHaveValue('Old');
    expect(onSave).not.toHaveBeenCalled();
  });

  it('follows outside updates while not editing', () => {
    const { view, input } = setup();
    view.rerender(<EditableText label="Name" value="From other tab" onSave={vi.fn()} />);
    expect(input).toHaveValue('From other tab');
  });

  it('keeps the draft and shows the error when saving fails', async () => {
    const onSave = vi.fn().mockRejectedValue(new Error('Name cannot be empty.'));
    const { user, input } = setup({ onSave });
    await user.clear(input);
    await user.type(input, ' {Enter}');
    expect(await screen.findByText('Name cannot be empty.')).toBeInTheDocument();
    expect(input).toHaveValue(' ');
  });
});
