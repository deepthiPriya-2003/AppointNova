import {Component} from "react" 
import {Link} from "react-router-dom" 
import "./index.css"

class BookAppointment extends Component{
    state = {
    name: "",
    email: "",

    showPopup:"false",
    
  }; 


    onChangeName = (event) => {
    const PatientName = event.target.value;
    this.setState({ name: PatientName});
  };

    onChangeEmail = (event) => {
    const emailValue = event.target.value;
    this.setState({ email: emailValue});
  };
    onClickBookAppointment = (event) => {
        event.preventDefault()
        this.setState({showPopup:"true"})
    }; 

    onClickClosePopup=()=>{
         this.setState({showPopup:"false", })


    }
    render(){ 
        const {showPopup}=this.state
        return(
            <div className="bg-container">
               <form className="booking-container" onSubmit={this.onClickBookAppointment}>
                       <h2 className="ms-5 ps-4">Book Your Appointment</h2>
                        <div className="form-group">
                            <label htmlFor="name">
                            Patient Name<span className="star">*</span>
                            </label>
                            <input type="text" id="name" onChange={this.onChangeName} placeholder="Enter Patient Name" required />
                            </div>
                        <div className="form-group">
                            <label htmlFor="email">
                            Email address<span className="star">*</span>
                            </label>
                            <input
                                type="email"
                                id="email"
                                onChange={this.onChangeEmail} 
                                placeholder="Enter Email Address"
                                required
                            />
                            </div>
                        <div className="form-group">
                            <label htmlFor="date">
                            Date <span className="star">*</span>
                            </label>
                            <input
                                type="date"
                                id="date"
                                onChange={this.onChangeDate}
                                required
                            />
                            </div>
                        <div className="form-group">
                            <label htmlFor="time">
                            Time <span className="star">*</span>
                            </label>
                            <input
                                type="time"
                                id="time"
                                onChange={this.onChangeTime}
                                required
                            /> 
                            </div> 
                        <div className="mt-5 ms-5">
                            <button className="btn btn-primary button-styling" type="submit">Book Appointment</button>
                        </div>
                        </form>
                         
                        {showPopup==="true" && (
                        <div className="modal d-block" tabIndex="-1" role="dialog">
                        <div className="modal-dialog modal-dialog-centered" role="document">
                            <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Appointment Confirmed</h5>
                                <Link to={`/`} className="link-item"> 
                                <button type="button" className="close" onClick={this.onClickClosePopup}>
                                <span>&times;</span>
                                </button>
                                </Link>
                            </div>
                            <div className="modal-body">
                                <p>Your appointment has been booked successfully!</p> 
                                <p><strong>Please be available at the mentioned time slot.</strong></p>
                            </div>
                            <div className="modal-footer"> 
                                <Link to={`/`} className="link-item"> 
                                <button type="button" className="btn btn-success" onClick={this.onClickClosePopup}>
                                
                                Close
                                </button>
                                </Link>
                            </div>
                            </div>
                        </div>
                        </div>
                           )}
                    </div>
        )
    }
}

export default BookAppointment