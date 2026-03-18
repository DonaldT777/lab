import React, { Component } from 'react'

class Form extends Component {
  initialState = {
    firstName: '',
    lastName: '',
    email: '',
  }

  state = this.initialState

  handleChange = (event) => {
    const { name, value } = event.target
    this.setState({
      [name]: value,
    })
  }

  submitForm = () => {
    this.props.handleSubmit(this.state)
    this.setState(this.initialState)
  }

  render() {
    const { firstName, lastName, email } = this.state

    return (
      <form>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', marginBottom: '20px' }}>
          <button 
            type="button" 
            style={{ backgroundColor: '#a52a2a', color: 'white', padding: '10px 15px', border: 'none', borderRadius: '4px' }}
            onClick={this.submitForm}
          >
            Add User
          </button>
          
          <div>
            <label>FirstName</label><br/>
            <input type="text" name="firstName" value={firstName} onChange={this.handleChange} />
          </div>
          
          <div>
            <label>LastName</label><br/>
            <input type="text" name="lastName" value={lastName} onChange={this.handleChange} />
          </div>
          
          <div>
            <label>Email</label><br/>
            <input type="text" name="email" value={email} onChange={this.handleChange} />
          </div>
        </div>
      </form>
    )
  }
}

export default Form
