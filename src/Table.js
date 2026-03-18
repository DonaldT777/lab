import React from 'react'

const TableHeader = () => {
  return (
    <thead>
      <tr>
        <th>Id</th>
        <th>FirstName</th>
        <th>LastName</th>
        <th>Email</th>
        <th>Action</th>
      </tr>
    </thead>
  )
}

const TableBody = (props) => {
  const rows = props.userData.map((row, index) => {
    return (
      <tr key={index}>
        <td>{index + 1}</td>
        <td>{row.firstName}</td>
        <td>{row.lastName}</td>
        <td>{row.email}</td>
        <td>
          <button 
            style={{backgroundColor: '#d9534f', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px'}}
            onClick={() => props.removeUser(index)}
          >
            Delete
          </button>
        </td>
      </tr>
    )
  })

  return <tbody>{rows}</tbody>
}

const Table = (props) => {
  const { userData, removeUser } = props

  return (
    <table>
      <TableHeader />
      <TableBody userData={userData} removeUser={removeUser} />
    </table>
  )
}

export default Table
