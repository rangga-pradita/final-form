import { Form, Field } from "react-final-form";

export default function App() {
  const onSubmit = (values) => {
    alert(JSON.stringify(values, null, 2));
  };

  const validate = (values) => {
    const errors = {};

    if (!values.name){
      errors.name = "Nama tidak boleh kosong";
    }else if (values.name.length < 5){
      errors.name = "Nama minimal 5 huruf";
    }else if (values.name.length > 12){
      errors.name = "Nama maksimal 12 huruf";
    }

    if (!values.email){
      errors.email = "Email tidak boleh kosong";
    }

    if (!values.password){
      errors.password = "Password tidak boleh kosong";
    }else if (values.password.length < 5){
      errors.password = "Password minimal 6 huruf";
    }
    return errors;
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Form Registrasi</h2>

      <Form 
        onSubmit={onSubmit}
        validate={validate}
        render={({ handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            <div>
              <label>Nama</label><br/>
              <Field name="name">
                {({input, meta}) => (
                  <div>
                    <input {...input} type="text" placeholder="Nama"/>
                    {meta.error && meta.touched && (
                      <span style={{ color: "red" }}>{meta.error}</span>
                    )}
                  </div>
                )}
              </Field>
            </div>
            <br/>

            <div>
              <label>Email</label><br/>
              <Field name="email">
                {({ input, meta}) => (
                  <div>
                    <input {...input} type="email" placeholder="Email"/>
                    {meta.error && meta.touched && (
                      <span style={{ color: "red" }}>{meta.error}</span>
                    )}
                  </div>
                )}
              </Field>
            </div>
            <br/>

            <div>
              <label>Password</label><br/>
              <Field name="password">
                {({ input, meta}) => (
                  <div>
                    <input {...input} type="password" placeholder="Password"/>
                    {meta.error && meta.touched &&(
                      <span style={{ color: "red" }}>{meta.error}</span>
                    )}
                  </div>
                )}
              </Field>
            </div>
            <br/>

            <button type="submit">Submit</button>
          </form>
        )}
        />
    </div>
  );
}