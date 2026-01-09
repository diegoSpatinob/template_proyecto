import { Fragment, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { CreateUserDTO } from "../../domain/dto/CreateUserDTO";
import { createUserUseCase } from "../../composition/container";

const InputUser = () => {
    const navigate = useNavigate();

    const [roleId, setRoleId] =
        useState<CreateUserDTO["role_id"]>("STUDENT");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");

    const onSubmitForm = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await createUserUseCase.execute({
                role_id: roleId,
                full_name: fullName,
                email: email,
            });

            navigate("/");
        } catch (err) {
            console.error("Error al registrar usuario", err);
        }
    };

    return (
        <Fragment>
            <h1 className="text-center mt-5">Registrar Usuario</h1>

            <form className="mt-4" onSubmit={onSubmitForm}>
                <select
                    className="form-control mb-3"
                    value={roleId}
                    onChange={(e) =>
                        setRoleId(e.target.value as CreateUserDTO["role_id"])
                    }
                >
                    <option value="STUDENT">STUDENT</option>
                    <option value="LAB_TECHT">LAB_TECHT</option>
                </select>

                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <button className="btn btn-success w-100">
                    Guardar
                </button>
            </form>
        </Fragment>
    );
};

export default InputUser;
