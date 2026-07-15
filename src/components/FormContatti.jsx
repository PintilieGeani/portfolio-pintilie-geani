import { useForm } from "react-hook-form"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faUser, faEnvelope, faPhone, faMessage } from "@fortawesome/free-solid-svg-icons"

const FormContatti = () => {

    const { register, handleSubmit, formState: { errors } } = useForm()

    const onSubmit = (data) => {
        console.log(data)
    }

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)} className="form-contatti">
                {/* Full Name */}
                <div className="form-contatti-formData ">
                    <label htmlFor="fullName">Full Name</label>
                    <div className="input-wrapper">
                        <input
                            type="text"
                            {...register("fullName", { required: true })}
                            placeholder="Full name"
                        />
                        <FontAwesomeIcon icon={faUser} className="form-contatti-icon" />
                    </div>

                    {errors.fullName && <p>Please enter your full name</p>}
                </div>

                {/* Email */}
                <div className="form-contatti-formData">
                    <label htmlFor="email">Email</label>
                    <div className="input-wrapper">
                        <input
                            type="text"
                            {...register("email",
                                {
                                    required: true,
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Please enter a valid email address"
                                    }
                                }
                            )}
                            placeholder="Enter your Email"
                        />
                        <FontAwesomeIcon icon={faEnvelope} className="form-contatti-icon" />
                    </div>

                    {errors.email && <p>Please enter a valid email address</p>}
                </div>


                <div className="form-contatti-formData">
                    <label htmlFor="phone">Phone Number</label>
                    <div className="input-wrapper">
                        <input
                            type="tel"
                            {...register("phone",
                                {
                                    required: true,
                                    pattern: {
                                        value: /^[0-9]{6,15}$/,
                                        message: "Please enter a valid telephone number"
                                    }
                                }
                            )}
                            placeholder="Enter your phone number"
                        />
                        <FontAwesomeIcon icon={faPhone} className="form-contatti-icon" />
                    </div>

                    {errors.phone && <p>Please enter a valid email address</p>}
                </div>

                {/* Message */}
                <div className="form-contatti-formData">
                    <label htmlFor="full-name">Message</label>
                    
                    <div className="input-wrapper">
                    <textarea
                        name="message"
                        id="message"
                        {...register("message", { required: true })}
                        placeholder="Insert your message..."
                        minLength={10}
                        maxLength={500}
                    >
                    </textarea>
                    <FontAwesomeIcon icon={faMessage} className="text-area-icon" />
                    </div>
                    {errors.message && <p>Please, insert a message</p>}
                </div>

                <div className="btn-primary btn-flex-start">
                    <button>Submit</button>
                </div>

            </form>
        </>
    )
}

export default FormContatti