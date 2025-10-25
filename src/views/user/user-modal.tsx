import { useEffect, useState } from "react";
import { validateValue } from "../../utils/validation";
import { InputCustom } from "../../components/common";
import type { TUserPayload } from "../../api/user-api";
import type { TRole } from "../../api/role-api";
import FilterTabs from "../../components/common/filter-tabs";

type TUserModalProps = {
  isEditing: boolean;
  newUser: TUserPayload;
  setNewUser: (user: TUserPayload) => void;
  roles: TRole[];
  triggerValidation: boolean;
  onValidChange?: (isValid: boolean) => void;
};
export function UserModal({
  isEditing,
  newUser,
  setNewUser,
  roles,
  triggerValidation,
  onValidChange,
}: TUserModalProps) {
  const [fullname, setFullname] = useState(newUser.fullname ?? "");
  const [email, setEmail] = useState(newUser.email ?? "");
  const [password, setPassword] = useState(newUser.password ?? "");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [roleId, setRoleId] = useState(newUser.roleId ?? "");

  const [errorFields, setErrorFields] = useState<any>({
    fullname: null,
    email: null,
    password: null,
    confirmPassword: null,
    roleId: null,
  });

  const [touchedFields, setTouchedFields] = useState<any>({
    fullname: false,
    email: false,
    password: false,
    confirmPassword: false,
    roleId: false,
  });

  useEffect(() => {
    setTouchedFields({
      fullname: false,
      email: false,
      password: false,
      confirmPassword: false,
      roleId: false,
    });
  }, []);

  useEffect(() => {
    const formHasError =
      Boolean(errorFields.fullname) ||
      Boolean(errorFields.email) ||
      Boolean(errorFields.password) ||
      Boolean(errorFields.confirmPassword) ||
      Boolean(errorFields.roleId);

    const isValid = !formHasError;

    if (onValidChange) {
      onValidChange(isValid);
    }
  }, [errorFields, onValidChange]);

  useEffect(() => {
    const needRequired =
      !isEditing && (triggerValidation || touchedFields.fullname);
    const err = validateValue(fullname, "fullname", {
      minLength: 0,
      maxLength: 50,
      required: needRequired,
    });
    setErrorFields((prev: any) => ({ ...prev, fullname: err }));
    if (!err) {
      setNewUser({
        ...newUser,
        fullname: fullname.trim() !== "" ? fullname : "",
      });
    }
  }, [fullname, triggerValidation, touchedFields.fullname, isEditing]);

  useEffect(() => {
    const needRequired =
      !isEditing && (triggerValidation || touchedFields.email);
    const err = validateValue(email, "email", {
      minLength: 0,
      maxLength: 255,
      required: needRequired,
    });
    setErrorFields((prev: any) => ({ ...prev, email: err }));
    if (!err) {
      setNewUser({
        ...newUser,
        email: email.trim() !== "" ? email : "",
      });
    }
  }, [email, triggerValidation, touchedFields.email, isEditing]);

  useEffect(() => {
    const needRequired =
      !isEditing && (triggerValidation || touchedFields.password);
    const err = validateValue(password, "password", {
      minLength: 0,
      maxLength: 50,
      required: needRequired,
    });
    setErrorFields((prev: any) => ({ ...prev, password: err }));
    if (!err) {
      setNewUser({
        ...newUser,
        password: password.trim() !== "" ? password : "",
      });
    }
  }, [password, triggerValidation, touchedFields.password, isEditing]);

  useEffect(() => {
    const needRequired =
      !isEditing && (triggerValidation || touchedFields.confirmPassword);

    const err = validateValue(confirmPassword, "password", {
      minLength: 0,
      maxLength: 50,
      required: needRequired,
    });

    if (err) {
      setErrorFields((prev: any) => ({ ...prev, confirmPassword: err }));
      return;
    }

    if (password === "" || confirmPassword === "") {
      setErrorFields((prev: any) => ({ ...prev, confirmPassword: null }));
      return;
    }

    if (password !== confirmPassword) {
      setErrorFields((prev: any) => ({
        ...prev,
        confirmPassword: "Passwords do not match",
      }));
      return;
    }

    setErrorFields((prev: any) => ({ ...prev, confirmPassword: null }));
  }, [
    confirmPassword,
    password,
    triggerValidation,
    touchedFields.confirmPassword,
    isEditing,
  ]);

  useEffect(() => {
    const needRequired =
      !isEditing && (triggerValidation || touchedFields.roleId);
    const err = validateValue(roleId, "text", {
      minLength: 0,
      maxLength: 50,
      required: needRequired,
    });
    setErrorFields((prev: any) => ({ ...prev, roleId: err }));
    if (!err) {
      setNewUser({
        ...newUser,
        roleId: roleId.trim() !== "" ? roleId : "",
      });
    }
  }, [roleId, triggerValidation, touchedFields.roleId, isEditing]);

  return (
    <div className="flex flex-col gap-4">
      <InputCustom
        type="text"
        labelOut="Fullname"
        placeholder="Fullname"
        value={fullname}
        onChange={(e) => setFullname(e.target.value)}
        onBlur={() => setTouchedFields({ ...touchedFields, fullname: true })}
        error={errorFields.fullname ?? undefined}
        isRequire={true}
      />
      <InputCustom
        type="email"
        labelOut="Email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onBlur={() => setTouchedFields({ ...touchedFields, email: true })}
        error={errorFields.email ?? undefined}
        isRequire={true}
      />

      <InputCustom
        type="password"
        labelOut="Password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onBlur={() => setTouchedFields({ ...touchedFields, password: true })}
        error={errorFields.password ?? undefined}
        isRequire={!isEditing}
      />
      <InputCustom
        type="password"
        labelOut="Confirm Password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        onBlur={() =>
          setTouchedFields({ ...touchedFields, confirmPassword: true })
        }
        error={errorFields.confirmPassword ?? undefined}
        isRequire={!isEditing}
      />

      <FilterTabs
        label="Roles"
        tabs={roles.map((tab: TRole) => ({
          label: tab.name,
          value: tab.id,
        }))}
        selectedTab={roleId}
        onSelect={(value: string) => {
          setRoleId(value);
        }}
        error={errorFields.roleId ?? undefined}
        isRequired={!isEditing}
      />
    </div>
  );
}
