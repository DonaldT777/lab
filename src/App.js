import React, { Component } from 'react';
import Table from './Table';
import Form from './Form';

class App extends Component {
    state = {
        users: [
            {firstName: 'John', lastName: 'Doe', email: 'john@gmail.com' },
            { firstName: 'Dhiraj', lastName: 'Ray', email: 'only2dhir@gamil.com'},
        ],
    };

    removeUser = index => {
        const { Users } = this.state;
    
        this.setState({
            users: users.filter((users, i) => { 
                return i !== index;
            })
        });
    }

    handleSubmit = (user) => {
        this.setState({users: [...this.state.users, user]});
    }

    render() {
        const { users } = this.state;
        
        return (
            <div className="container">
                <h1>Users</h1>
                <Form handleSubmit={this.handleSubmit} />
                <Table 
                    userData={users}
                    removeUser={this.removeUser}
                />
                
            </div>
        );
    }
}

export default App;