import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import import type { MemberRegistration } from '../types/member';
import FormInput from '../components/FormInput';
import FileUpload from '../components/FileUpload';

const RegistrationForm: React.FC = () => {
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors }
    } = useForm<MemberRegistration>();

    const onSubmit: SubmitHandler<MemberRegistration> = (data) => {
        console.log("Submitting to ADI Curime Backend:", data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="adi-form-container">
            <h2>ADI Member Registration</h2>

            <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>

                {/* Identity Data */}
                <FormInput
                    label="Identity Number"
                    placeholder="e.g. 501230456"
                    error={errors.idNumber?.message}
                    {...register("idNumber", { required: "ID is required" })}
                />

                <FormInput
                    label="First Name"
                    error={errors.firstName?.message}
                    {...register("firstName", { required: "First name is required" })}
                />

                {/* Demographic Data */}
                <FormInput
                    label="Birth Date"
                    type="date"
                    {...register("birthDate", { required: "Birth date is required" })}
                />

                <FormInput
                    label="Phone Number"
                    placeholder="8888-8888"
                    {...register("phone", { required: "Phone is required" })}
                />

            </div>

            {/* Attachments Section */}
            <h3 style={{ marginTop: '20px' }}>Required Documentation</h3>
            <div style={{ display: 'flex', gap: '20px' }}>
                <FileUpload
                    label="ID Front"
                    onFileSelect={(file) => setValue('idFront', file)}
                />
                <FileUpload
                    label="ID Back"
                    onFileSelect={(file) => setValue('idBack', file)}
                />
            </div>

            <button type="submit" style={{ marginTop: '30px', padding: '10px 20px' }}>
                Save Member
            </button>
        </form>
    );
};

export default RegistrationForm;