import React, {useState } from 'react';
import "../../style/infoAboutServiceStation/general-info.scss";
import { ServiceType } from "./ServiceType.ts";
import { getServiceInfo } from "./Functions/getServiceInfo.ts";
import {getStoUsers} from "./Functions/getStoUsers.ts";
import {UserType} from "./UserType.ts";
import Edit from "../../img/icons/edit.svg";
import Plus from "../../img/icons/Плюс.svg";
import saveDataUser from "./Functions/EditUser.ts";
import saveNewUser from "./Functions/AddUser.ts";
import {useQuery} from "react-query";
import saveServiceData from "./Functions/EditSTO.ts";
//import {getImage} from "./Functions/getImage.ts";

interface InformationAboutTheCurrentTariffType {
    stoData: ServiceType;
    token: string | null;
}

const EmployeeManagment: React.FC<InformationAboutTheCurrentTariffType> = ({ token , stoData}) => {
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingIndex, setEditingIndex] = useState<number>(-1);
    const inititalState: ServiceType = {
        id: 0,
        name: null,
        contacts: null,
        INN: null,
        OGRNIP: null,
        post_index: null,
        address: null,
        website: null,
        sub_date: null,
        hour_price: null,
        paint_k: null,
        repair_k: null,
    }
    const initialUserState: UserType = {
        id: null,
        login: null,
        password: null,
        role: null,
        name: null,
        sto_id: null,
    }

    const [editableData, setEditableData] = useState<ServiceType>(inititalState);
    const [editedUser, setEditedUser] = useState<UserType>(initialUserState);
    const [newUser, setNewUser] = useState<UserType>(initialUserState);

    const { data: users, isLoading: isLoadingUsers, refetch: refetchUsers } = useQuery("usersdata", () => getStoUsers(token, stoData.id));
    const { data: data, isLoading: isLoadingData, refetch: refetchData } = useQuery("dataservice", () => getServiceInfo(token, stoData.id));

    const handleRefetchUsers = async (): Promise<void> => {
        await refetchUsers();
    };

    const handleRefetchData = async (): Promise<void> => {
        await refetchData();
    };

    if (isLoadingData || isLoadingUsers) {
        return <p>Загрузка...</p>;
    }

    if (!data || !users) {
        return <p>Нет данных для отображения.</p>;
    }

    const handleEditClick = () => {
        setEditableData(data);
        setIsEditing(true);
    };

    const handleSaveClick = () => {
        void saveServiceData(editableData, handleRefetchData, token);
        setIsEditing(false);
        void handleRefetchData();
    };

    const handleCancelClick = () => {
        setEditableData(data);
        setIsEditing(false);
    };

    const handleInputChange = (inputValue: React.ChangeEvent<HTMLInputElement>, field: string): void => {
        let value: string | number | null = inputValue.target.value;

        if (value == ""){
            value = null;
        }

        setEditableData(prevData => ({
            ...prevData,
            [field]: value
        }));

    };

    const handleInputChangeNum = (inputValue: React.ChangeEvent<HTMLInputElement>, field: string): void => {
        let value: string | number | null = inputValue.target.value.replace(/[^0-9]/g, "");

        if (value == ""){
            value = null;
        }

        setEditableData(prevData => ({
            ...prevData,
            [field]: value
        }));

    };

    return (
        <section className="general-info">
            <div className="info-container">
                <div className="general-info__inner">
                    <div className="general-info__info-container">
                        <h5>Мой СТО</h5>
                            {isEditing ? (
                                <div className="info-list">
                                    <div className="info-item">
                                        <span>Название СТО</span>
                                        <input
                                            type="text"
                                            value={editableData.name ?? ""}
                                            onChange={(e) => {
                                                handleInputChange(e, "name")
                                            }}
                                        />
                                    </div>
                                    <div className="info-item">
                                        <span>Адресс</span>
                                        <input
                                            type="text"
                                            value={editableData.address ?? ""}
                                            onChange={(e) => {
                                                handleInputChange(e, "address")
                                            }}
                                        />
                                    </div>
                                    <div className="info-item">
                                        <span>Сайт СТО</span>
                                        <input
                                            type="text"
                                            value={editableData.website ?? ""}
                                            onChange={(e) => {
                                                handleInputChange(e, "website")
                                            }}
                                        />
                                    </div>
                                    <div className="info-item">
                                        <span>Контактная информация</span>
                                        <input
                                            type="text"
                                            value={editableData.contacts ?? ""}
                                            onChange={(e) => {
                                                handleInputChange(e, "contacts")
                                            }}
                                        />
                                    </div>
                                    <div className="info-item">
                                        <span>Почтовый индекс</span>
                                        <input
                                            value={editableData.post_index ?? ""}
                                            onChange={(e) => {
                                                handleInputChangeNum(e, "post_index")
                                            }}
                                        />
                                    </div>
                                    <div className="info-item">
                                        <span>ИНН</span>
                                        <input
                                            value={editableData.INN ?? ""}
                                            onChange={(e) => {
                                                handleInputChangeNum(e, "INN")
                                            }}
                                        />
                                    </div>
                                    <div className="info-item">
                                        <span>ОГРНИП</span>
                                        <input
                                            type="text"
                                            value={editableData.OGRNIP ?? ""}
                                            onChange={(e) => {
                                                handleInputChangeNum(e, "OGRNIP")
                                            }}
                                        />
                                    </div>
                                    <div className="info-item">
                                        <span>Цена норма-часа</span>
                                        <input
                                            type="text"
                                            value={editableData.hour_price ?? ""}
                                            onChange={(e) => {
                                                handleInputChangeNum(e, "hour_price")
                                            }}
                                        />
                                    </div>
                                    <div className="info-item">
                                        <span>Коэф. окраски</span>
                                        <input
                                            type="text"
                                            value={editableData.paint_k ?? ""}
                                            onChange={(e) => {
                                                handleInputChangeNum(e, "paint_k")
                                            }}
                                        />
                                    </div>
                                    <div className="info-item">
                                        <span>Коэф. ремонта</span>
                                        <input
                                            type="text"
                                            value={editableData.repair_k ?? ""}
                                            onChange={(e) => {
                                                handleInputChangeNum(e, "repair_k")
                                            }}
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="info-list">
                                    <div className="info-item">
                                        <span>Название СТО</span><p>{data.name ?? "---"}</p>
                                    </div>
                                    <div className="info-item">
                                        <span>Юр. адрес</span><p>{data.address ?? "---"}</p>
                                    </div>
                                    <div className="info-item">
                                        <span>Факт. адрес, телефон, сайт</span><p>{data.website ?? "---"}</p>
                                    </div>

                                    <div className="info-item">
                                        <span>ИНН</span><p>{data.INN ?? "---"}</p>
                                    </div>
                                    <div className="info-item">
                                        <span>ОГРН</span><p>{data.OGRNIP ?? "---"}</p>
                                    </div>
                                    <div className="info-item">
                                        <span>Цена норма-часа</span><p>{data.hour_price ?? "---"}</p>
                                    </div>
                                    <div className="info-item">
                                        <span>Коэф. окраски</span><p>{data.paint_k ?? "---"}</p>
                                    </div>
                                    <div className="info-item">
                                        <span>Коэф. ремонта</span><p>{data.repair_k ?? "---"}</p>
                                    </div>
                                </div>
                            )}
                    </div>
                    <div className="general-info__button-container">
                        {isEditing ? (
                            <>
                                <button className="save" onClick={handleSaveClick}>Сохранить</button>
                                <button className="cancel" onClick={handleCancelClick}>Отмена</button>
                            </>
                        ) : (
                            <button onClick={handleEditClick}>Редактировать</button>
                        )}
                    </div>
                    <div className="general-info__users-container">
                        <h5>Пользователи в системе</h5>
                        <div className="general-info__users-list">
                            {users.map((employee, index) => (
                                <li className="detail-text-long" key={index}>
                                    <div className="users-info">
                                        {editingIndex === index ? (
                                            <div className="input-container">
                                                <div className="edit-users-form">
                                                    <input
                                                        type="text"
                                                        value={editedUser.name ?? ""}
                                                        onChange={(e) => {
                                                            setEditedUser({
                                                                ...editedUser,
                                                                name: e.target.value
                                                            })
                                                        }}
                                                    />
                                                    <input
                                                        type="text"
                                                        value={editedUser.login ?? ""}
                                                        onChange={(e) => {
                                                            setEditedUser({
                                                                ...editedUser,
                                                                login: e.target.value
                                                            })
                                                        }}
                                                    />
                                                </div>
                                                <div className="edit-users-form">
                                                    <input
                                                        type="text"
                                                        value={editedUser.password ?? ""}
                                                        onChange={(e) => {
                                                            setEditedUser({
                                                                ...editedUser,
                                                                password: e.target.value
                                                            })
                                                        }}
                                                    />
                                                    <select
                                                        value={editedUser.role ?? ""}
                                                        onChange={(e) => {
                                                            setEditedUser({
                                                                ...editedUser,
                                                                role: Number(e.target.value)
                                                            });
                                                        }}
                                                        className="employee-input"
                                                    >
                                                        <option value="">Выберите роль</option>
                                                        <option value="1">Директор</option>
                                                        <option value="2">Начальник цеха</option>
                                                    </select>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <span className="users-name">{employee.name ?? ""}</span>
                                            </>
                                        )}
                                    </div>
                                    <div className="users-actions">
                                        {editingIndex === index ? (
                                            <div className="edit-users-form">
                                                <button onClick={() => {
                                                    void saveDataUser(editedUser, handleRefetchUsers, token);
                                                    void handleRefetchUsers();
                                                    setEditingIndex(-1);
                                                }} className="save-button">
                                                    Сохранить
                                                </button>
                                            </div>

                                        ) : (
                                            <>
                                                <button
                                                    onClick={() => {
                                                        setEditingIndex(index);
                                                        setEditedUser(users[index]);
                                                    }}
                                                    className="edit-icon"
                                                >
                                                    <img  src={Edit} alt={"Edit"}/>
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </li>
                            ))
                            }
                            {showAddForm && (
                                <div className="input-container-adding">
                                    <div className="edit-users-form">
                                        <input
                                            type="text"
                                            placeholder="Имя пользователя"
                                            value={newUser.name ?? ""}
                                            onChange={(e) => {
                                                setNewUser({
                                                    ...newUser,
                                                    name: e.target.value
                                                });
                                            }}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Логин"
                                            value={newUser.login ?? ""}
                                            onChange={(e) => {
                                                setNewUser({
                                                    ...newUser,
                                                    login: e.target.value
                                                });
                                            }}
                                        />
                                    </div>
                                    <div className="edit-users-form">
                                        <input
                                            type="text"
                                            placeholder="Пароль"
                                            value={newUser.password ?? ""}
                                            onChange={(e) => {
                                                setNewUser({
                                                    ...newUser,
                                                    password: e.target.value
                                                });
                                            }}
                                        />
                                        <select
                                            value={newUser.role ?? ""}
                                            onChange={(e) => {
                                                setNewUser({
                                                    ...newUser,
                                                    role: Number(e.target.value)
                                                });
                                            }}
                                            className="employee-input"
                                        >
                                            <option value="3">Выберите роль</option>
                                            <option value="1">Директор</option>
                                            <option value="2">Начальник цеха</option>
                                        </select>
                                        <div className="button-container">
                                            <div className="edit-users-form">
                                                <button onClick={() => {
                                                    setShowAddForm(false);
                                                    const addingUser: UserType = {...newUser, sto_id: stoData.id};
                                                    void saveNewUser(addingUser, token);
                                                    void handleRefetchUsers();
                                                    setNewUser(initialUserState);
                                                }}>Сохранить
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div className="general-info__adding">
                                <a className="general-info__adding-link" onClick={() => {
                                    setShowAddForm(true)
                                }}>
                                    <img className="general-info__adding-img" src={Plus} alt="plus"/>
                                </a>
                                <p className="general-info__adding-text" onClick={() => {
                                    setShowAddForm(true)
                                }}>
                                    Добавить пользователя в систему
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default EmployeeManagment;
