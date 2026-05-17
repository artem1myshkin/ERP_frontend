import React, { useEffect, useMemo, useState } from 'react';
import { useQuery, useQueryClient } from "react-query";
import "../../style/infoAboutServiceStation/employee-managment.scss";
import Plus from "../../img/icons/Плюс.svg";
import Edit from "../../img/icons/edit.svg";
import { EmployeeType } from "./EmployeeType.ts";
import saveDataEmployee from "./Functions/EditEmployee.ts";
import saveNewEmployee from "./Functions/AddEmployee.ts";
import addNewImg from "./Functions/addNewImage.ts";
import { getEmployees } from "./Functions/getEmplpyees.ts";
import { getImage } from "./Functions/getImage.ts";

interface InformationAboutTheCurrentTariffType {
    token: string | null;
}

type UploadMode = "edit" | "create";

const newEmployeeState: EmployeeType = {
    full_name: null,
    hire_date: null,
    id: null,
    position: null,
    termination_date: null,
    image: null,
};

const EmployeeManagment: React.FC<InformationAboutTheCurrentTariffType> = ({ token }) => {
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingIndex, setEditingIndex] = useState<number>(-1);
    const [newEmployee, setNewEmployee] = useState<EmployeeType>(newEmployeeState);
    const [editedEmployee, setEditedEmployee] = useState<EmployeeType>(newEmployeeState);
    const [editPreviewUrl, setEditPreviewUrl] = useState<string | null>(null);
    const [newPreviewUrl, setNewPreviewUrl] = useState<string | null>(null);
    const [isEditImageUploading, setIsEditImageUploading] = useState(false);
    const [isNewImageUploading, setIsNewImageUploading] = useState(false);
    const [editUploadError, setEditUploadError] = useState<string | null>(null);
    const [newUploadError, setNewUploadError] = useState<string | null>(null);

    const queryClient = useQueryClient();

    const { data: employees } = useQuery("employeedata", () => getEmployees(token), {
        enabled: !!token,
    });

    const idImageMap = useMemo(
        () => employees?.reduce<Record<number, number | null>>((acc, employee) => {
            if (employee.id !== null && employee.image !== null) {
                acc[employee.id] = employee.image;
            }
            return acc;
        }, {}),
        [employees]
    );

    const { data: imageData } = useQuery(
        ["employeeImages", idImageMap],
        () => getImage(token, idImageMap),
        {
            enabled: !!token && Array.isArray(employees),
        }
    );

    useEffect(() => {
        return () => {
            if (editPreviewUrl) {
                URL.revokeObjectURL(editPreviewUrl);
            }
        };
    }, [editPreviewUrl]);

    useEffect(() => {
        return () => {
            if (newPreviewUrl) {
                URL.revokeObjectURL(newPreviewUrl);
            }
        };
    }, [newPreviewUrl]);

    const getImageUrlById = (id: number | null | undefined) => {
        if (!imageData || id == null) return "";
        const image = imageData.find(item => item.id === id);
        return image?.imageUrl ?? "";
    };

    const invalidateEmployeeQueries = async () => {
        await queryClient.invalidateQueries("employeedata");
        await queryClient.invalidateQueries("employeeImages");
    };

    const uploadImage = async (file: File, mode: UploadMode) => {
        const previewUrl = URL.createObjectURL(file);
        const formData = new FormData();
        formData.append("image", file);

        if (mode === "edit") {
            if (editPreviewUrl) {
                URL.revokeObjectURL(editPreviewUrl);
            }
            setEditPreviewUrl(previewUrl);
            setEditUploadError(null);
            setIsEditImageUploading(true);
        } else {
            if (newPreviewUrl) {
                URL.revokeObjectURL(newPreviewUrl);
            }
            setNewPreviewUrl(previewUrl);
            setNewUploadError(null);
            setIsNewImageUploading(true);
        }

        try {
            const imageId = await addNewImg(formData, token);
            if (mode === "edit") {
                setEditedEmployee(prev => ({ ...prev, image: imageId }));
            } else {
                setNewEmployee(prev => ({ ...prev, image: imageId }));
            }
        } catch (error) {
            const message = error instanceof Error ? error.message : "Не удалось загрузить изображение";
            if (mode === "edit") {
                setEditUploadError(message);
            } else {
                setNewUploadError(message);
            }
            console.error(error);
        } finally {
            if (mode === "edit") {
                setIsEditImageUploading(false);
            } else {
                setIsNewImageUploading(false);
            }
        }
    };

    const handleEditStart = (index: number, employee: EmployeeType) => {
        setEditingIndex(index);
        setEditedEmployee(employee);
        setEditUploadError(null);
        if (editPreviewUrl) {
            URL.revokeObjectURL(editPreviewUrl);
            setEditPreviewUrl(null);
        }
    };

    const handleEditSave = async () => {
        try {
            const editedEmployeeWithDate: EmployeeType = {
                ...editedEmployee,
                hire_date: editedEmployee.hire_date ? editedEmployee.hire_date.substring(0, 10) : null,
            };

            await saveDataEmployee(editedEmployeeWithDate, invalidateEmployeeQueries, token);
            setEditingIndex(-1);
            if (editPreviewUrl) {
                URL.revokeObjectURL(editPreviewUrl);
                setEditPreviewUrl(null);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleCreateSave = async () => {
        try {
            const addingEmployee: EmployeeType = {
                ...newEmployee,
                hire_date: new Date().toISOString().split("T")[0],
            };

            await saveNewEmployee(addingEmployee, token);
            await invalidateEmployeeQueries();
            setShowAddForm(false);
            setNewEmployee(newEmployeeState);
            setNewUploadError(null);
            if (newPreviewUrl) {
                URL.revokeObjectURL(newPreviewUrl);
                setNewPreviewUrl(null);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const renderEmployeeAvatar = (employee: EmployeeType, previewUrl?: string | null) => {
        const imageUrl = previewUrl ?? getImageUrlById(employee.id);
        if (imageUrl) {
            return <img src={imageUrl} className="employee-img" alt={employee.full_name ?? "employee"} />;
        }

        return (
            <div className="employee-img employee-img--placeholder">
                {(employee.full_name ?? "?").slice(0, 1)}
            </div>
        );
    };

    const today = new Date();
    const formattedDate = today.toISOString().split("T")[0];

    if (!employees) {
        return <p>Данные сотрудников ещё не загружены...</p>;
    }

    return (
        <section className="employee-managment">
            <div className="info-container">
                <div className="employee-managment__inner">
                    <div className="employee-managment__employees">
                        <div className="employee-managment__employees-content">
                            <h5>Управление сотрудниками</h5>
                        </div>
                        <div className="employee-managment__employees-list">
                            {employees.map((employee, index) => (
                                <li className="detail-text-long" key={employee.id ?? index}>
                                    <div className="employee-info">
                                        {editingIndex === index ? (
                                            <div className="edit-employee-form">
                                                <input
                                                    type="text"
                                                    value={editedEmployee.full_name ?? ""}
                                                    onChange={(e) => { setEditedEmployee({ ...editedEmployee, full_name: e.target.value }); }}
                                                    className="employee-input"
                                                />
                                                <select
                                                    value={editedEmployee.position ?? ""}
                                                    onChange={(e) => { setEditedEmployee({ ...editedEmployee, position: e.target.value }); }}
                                                    className="employee-select"
                                                >
                                                    <option value="">Выберите должность</option>
                                                    <option value="Маляр">Маляр</option>
                                                    <option value="Кузовщик">Кузовщик</option>
                                                    <option value="Механик">Механик</option>
                                                    <option value="Слесарь">Слесарь</option>
                                                    <option value="Рихтовщик">Рихтовщик</option>
                                                    <option value="Директор">Директор</option>
                                                    <option value="Начальник цеха">Начальник цеха</option>
                                                </select>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => {
                                                        if (e.target.files?.[0]) {
                                                            void uploadImage(e.target.files[0], "edit");
                                                        }
                                                    }}
                                                    className="edit-employee-form-input-img"
                                                />
                                                {renderEmployeeAvatar(editedEmployee, editPreviewUrl)}
                                                {isEditImageUploading && <span>Загрузка изображения...</span>}
                                                {editUploadError && <span className="employee-name">{editUploadError}</span>}
                                            </div>
                                        ) : (
                                            <>
                                                {renderEmployeeAvatar(employee)}
                                                <span className="employee-name">{employee.full_name ?? ""}</span>
                                                <span className="employee-position">{employee.position ?? ""}</span>
                                            </>
                                        )}
                                    </div>

                                    <div className="employee-actions">
                                        {editingIndex === index ? (
                                            <div className="edit-employee-form">
                                                <button
                                                    disabled={isEditImageUploading}
                                                    onClick={() => {
                                                        void handleEditSave();
                                                    }}
                                                    className="save-button"
                                                >
                                                    {isEditImageUploading ? "Загрузка фото..." : "Сохранить"}
                                                </button>
                                            </div>
                                        ) : (
                                            <>
                                                <button
                                                    onClick={() => {
                                                        handleEditStart(index, employee);
                                                    }}
                                                    className="edit-icon"
                                                >
                                                    <img src={Edit} alt="Edit" />
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        const deletingEmployee: EmployeeType = {
                                                            ...employee,
                                                            hire_date: (employee.hire_date ?? "").substring(0, 10),
                                                            termination_date: formattedDate,
                                                        };

                                                        void saveDataEmployee(
                                                            deletingEmployee,
                                                            invalidateEmployeeQueries,
                                                            token
                                                        );
                                                    }}
                                                    className="edit-icon"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="20" height="20" viewBox="0 0 24 20">
                                                        <path d="M 10 2 L 9 3 L 3 3 L 3 5 L 21 5 L 21 3 L 15 3 L 14 2 L 10 2 z M 4.3652344 7 L 6.0683594 22 L 17.931641 22 L 19.634766 7 L 4.3652344 7 z"></path>
                                                    </svg>
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </li>
                            ))}

                            {showAddForm && (
                                <div className="add-employee-form">
                                    <input
                                        type="text"
                                        placeholder="Имя сотрудника"
                                        value={newEmployee.full_name ?? ""}
                                        onChange={(e) => { setNewEmployee({ ...newEmployee, full_name: e.target.value }); }}
                                    />
                                    <select
                                        value={newEmployee.position ?? ""}
                                        onChange={(e) => { setNewEmployee({ ...newEmployee, position: e.target.value }); }}
                                    >
                                        <option value="">Выберите должность</option>
                                        <option value="Маляр">Маляр</option>
                                        <option value="Кузовщик">Кузовщик</option>
                                        <option value="Механик">Механик</option>
                                        <option value="Слесарь">Слесарь</option>
                                        <option value="Рихтовщик">Рихтовщик</option>
                                        <option value="Директор">Директор</option>
                                        <option value="Начальник цеха">Начальник цеха</option>
                                    </select>

                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => {
                                            if (e.target.files?.[0]) {
                                                void uploadImage(e.target.files[0], "create");
                                            }
                                        }}
                                        className="edit-employee-form-input-img"
                                    />

                                    {renderEmployeeAvatar(newEmployee, newPreviewUrl)}
                                    {isNewImageUploading && <span>Загрузка изображения...</span>}
                                    {newUploadError && <span className="employee-name">{newUploadError}</span>}

                                    <button
                                        disabled={isNewImageUploading}
                                        onClick={() => {
                                            void handleCreateSave();
                                        }}
                                    >
                                        {isNewImageUploading ? "Загрузка фото..." : "Сохранить"}
                                    </button>
                                </div>
                            )}

                            <div className="employee-managment__adding">
                                <a className="employee-managment__adding-link" onClick={() => { setShowAddForm(true); }}>
                                    <img className="employee-managment__adding-img" src={Plus} alt="plus" />
                                </a>
                                <p className="employee-managment__adding-text" onClick={() => { setShowAddForm(true); }}>Добавить сотрудника</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EmployeeManagment;
