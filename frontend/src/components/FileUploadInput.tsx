interface FileUploadInputProps {
  onFileSelected: (file: File) => void;
}

function FileUploadInput({ onFileSelected }: FileUploadInputProps) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files![0];
    if (selectedFile) {
      onFileSelected(selectedFile);
    }
  };
  return (
    <input
      type="file"
      accept=".mp3,.mp4,.wav,.m4a,.webm"
      className="file:bg-skin-button-accent file:text-skin-base hover:file:bg-skin-button-accent-hover w-auto file:mr-4
      file:rounded-md file:border-0 file:px-4
      file:py-1 hover:file:cursor-pointer"
      onChange={handleFileChange}
    />
  );
}

export default FileUploadInput;
