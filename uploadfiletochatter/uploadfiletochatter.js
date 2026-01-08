import { LightningElement, track } from 'lwc';
import uploadFileAndMessage from '@salesforce/apex/FileUploaderController.uploadFileAndMessage'; // Apex method

export default class Uploadfiletochatter extends LightningElement {
    @track message = ''; // For storing the message
    fileData; // For storing file details

    // Handle message input change
    handleMessageChange(event) {
        this.message = event.target.value;
    }

    // Handle file input change
    handleFileChange(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                this.fileData = {
                    filename: file.name,
                    base64: reader.result.split(',')[1]
                };
            };
            reader.readAsDataURL(file);
        }
    }

    // Handle submit button click
    handleSubmit() {
        if (!this.message || !this.fileData) {
            alert('Please enter a message and upload a file before submitting.');
            return;
        }

        uploadFileAndMessage({
            message: this.message,
            fileName: this.fileData.filename,
            base64Data: this.fileData.base64
        })
            .then(() => {
                alert('File and message submitted successfully!');
                this.message = '';
                this.fileData = null;
                this.template.querySelector('lightning-input[type="file"]').value = null; // Clear file input
            })
            .catch((error) => {
                console.error('Error:', error);
                alert('An error occurred while submitting the file and message.'+error);
            });
    }
}