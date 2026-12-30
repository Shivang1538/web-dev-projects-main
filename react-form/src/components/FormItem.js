import { Form } from "react-bootstrap";

export const FormItem =  ({ item, onChange, answer })  => {
  const currentValue = answer ?? "";
  const handleChange = (value) => onChange(value, item.value);

  switch (item.type) {
    case 'text':
      return (
        <>
          <Form.Label htmlFor={item.value}>{item.label}</Form.Label>
          <Form.Control
            type="text"
            id={item.value}
            onChange={(e) => handleChange(e.target.value)}
            value={currentValue}
          />
        </>
      );
    case 'password':
      return (
        <>
          <Form.Label htmlFor="inputPassword5">{item.label}</Form.Label>
          <Form.Control
            type="password"
            id="inputPassword5"
            aria-describedby="passwordHelpBlock"
            onChange={(e) => handleChange(e.target.value)}
            value={currentValue}
          />
        </>
      );
    case 'information':
      return (
        <p>
          {item.label}
        </p>
      );
    case 'select':
      return (
        <div className="mt-2">
          <Form.Select
            aria-label={item.label}
            onChange={(e) => handleChange(e.target.value)}
            value={currentValue}
          >
            <option value="">{item.label}</option>
            {item.options.map((opt) => (
              <option key={`${item.value}-${opt}`} value={opt}>{opt}</option>
            ))}
          </Form.Select>
        </div>
      );
    default:
      return <></>;
  }
};
