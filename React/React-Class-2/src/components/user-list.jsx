import { useState } from "react"

const UserList = () => {
    const [users, changeUsers] = useState(["Ali", "Raheel", "Kumail", "Shahzaib"])
    return(
        <>
            <h1>User List</h1>
            {users.map((value) => {
                return (
                        <div key={value.id}>
                            {value}
                        </div>
                )
            })}
        </>
    )
}

export default UserList