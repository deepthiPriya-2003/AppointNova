import {Component} from "react" 
import {Link} from "react-router-dom" 
import "./index.css"


class DoctorProfile extends Component{
    constructor(props){
      super(props);
      this.id = props.id 
      console.log(props.id)
      this.state={
        doctorsData:[],
        doctorDetails:{}
      }
    } 
    

    getDoctorData=async()=>{
      let data = await fetch("/doctors.json") 
      let response = await data.json() 
      let doctorsDetails = await response 
      const selectedDoctor = doctorsDetails.find(eachDoctor => eachDoctor.id === this.id) 
     // console.log(selectedDoctor)
      this.setState({doctorsData:doctorsDetails, doctorDetails:selectedDoctor})
    }
    componentDidMount(){
      this.getDoctorData()
    }

    render(){
        const {doctorsData,doctorDetails}=this.state 
        console.log(doctorsData)
    return(
        <div className="bg-container">
            <div className="doctor-profile-container">
                     <div className="doctor-profile-info">
                      <div className="doc-image-container">
                         <img src={doctorDetails.image} className="doc-profile-image" alt="profile-Image" />   
                         
                        </div>
                        <div className="doctor-info">
                         <h1 className="fw-bold">{doctorDetails.speciality}</h1> 
                         <p className="fw-bold">Name: {doctorDetails.name}</p>
                         <p className="fw-bold">Specialization: {doctorDetails.speciality}</p>
                         <p className="fw-bold">Availability: {doctorDetails.availability}</p>
                         <p className="fw-bold">Experience: {doctorDetails.experience}</p>
                         <p className="fw-bold">Status: {doctorDetails.status==="Available Today"? <span className="green-dot"></span>:<span className="red-dot"></span>}<span className="fw-bolder">{doctorDetails.status}</span></p>
                         <p className="fw-bold">Fee: {doctorDetails.fee}</p>
                         {doctorDetails.status==="Available Today"? 
                         <Link to={`/BookAppointment`} className="link-item" key={doctorDetails.id}> 
                           <button className="btn btn-primary button-styling">Book Appointment</button>
                           </Link>
                          :
                          <button className="btn btn-primary button-styling disabled" aria-label="Close">Book Now</button>
                         }
                        </div>
                        

                      
                    </div>
                    <div>
                      <p className="doc-description">{doctorDetails.description}</p>
                      <Link to={`/`} className="link-item"> 
                           <button className="back-button">Back</button>
                            </Link>
                    </div>

               
            </div>
            
        </div>

    )
}
}

export default DoctorProfile