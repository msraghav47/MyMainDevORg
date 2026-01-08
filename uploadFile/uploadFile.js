import { LightningElement } from 'lwc';
import parseCSV from '@salesforce/apex/CSVController.parseCSV';
export default class FileUploader extends LightningElement {
    csvContent;
    handleFileChange(event) {
        const file = event.target.files[0]; // Get the selected file

        if (!file) {
            console.error('No file selected.');
            alert('No file selected.');
            return;
        }

        // Validate the file type
        if (file.type !== 'text/csv') {
            console.error('Invalid file type.');
            alert('Please upload a valid CSV file.');
            return;
        }

        const reader = new FileReader();

        // FileReader onload event
        reader.onload = () => {
            this.csvContent = reader.result; // Get the file content

            // Call the Apex method
            parseCSV({ cc : this.csvContent })
                .then((result) => {
                    if(result == true)
                    {
                        alert('file is valid');
                    }
                    else{
                        alert('file is not valid');
                    }
                })
                .catch((error) => {
                    console.error('Error in Apex call:', error);
                    alert(`An error occurred: ${error.body ? error.body.message : error}`);
                });
        };

        // Read the file as text
        reader.readAsText(file);
    }
}