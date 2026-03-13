import React, { useRef } from 'react';

interface FileUploadProps {
    label: string;
    onFileSelect: (file: File) => void;
    accept?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ label, onFileSelect, accept = "image/*" }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleButtonClick = () => {
        // Programmatically trigger the hidden input
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onFileSelect(file);
        }
    };

    return (
        <div className="file-upload-container">
            <label>{label}</label>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept={accept}
                style={{ display: 'none' }}
            />
            <button type="button" onClick={handleButtonClick} className="btn-secondary">
                Select Image
            </button>
        </div>
    );
};

export default FileUpload;