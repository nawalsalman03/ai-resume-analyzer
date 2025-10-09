import {useCallback} from 'react'
import {useDropzone} from 'react-dropzone'
import { formatSize } from '~/lib/format'

interface FileUploaderProps {
    onFileSelect?: (file: File | null) => void;
}

const FileUploader = ({onFileSelect}: FileUploaderProps) => {

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const file= acceptedFiles[0] || null;

        onFileSelect?.(file);
    }, [onFileSelect])
    const {getRootProps, getInputProps, isDragActive,acceptedFiles} = useDropzone({
        onDrop,
        multiple:false,
        accept:{'application/pdf': ['.pdf']},
        maxSize: 20 * 1024 * 1024,
    })
    const file=acceptedFiles[0] || null;


    return (
    <div className="w-full gradient-border">
        <div {...getRootProps()}>

            <input {...getInputProps()} name="resume"/>

            <div className="space-y-4 cursor-pointer p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg transition-colors hover:border-blue-500 dark:hover:border-blue-400">

                {file ? (
                    <div className="uploader-selected-file" onClick={(e) =>e.stopPropagation()}>

                    <img src="/images/pdf.png" alt="pdf" className="size-10"/>
                        <div className="flex items-center space-x-3">
                            <div>

                                <p className="text-lg font-medium text-gray-700  max-w-xs">
                                    {file.name}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {formatSize(file.size)}
                                </p>
                            </div>
                            <p className="mt-2 text-sm text-blue-600 dark:text-blue-400">
                                Click to change file
                            </p>
                        </div>
                        <button className="p-2 cursor-pointer onClick={() => onFileSelect?.(null)}">
                            <img src="/icons/cross.svg"  alt="remove" className="w-4 h-4"/>
                        </button>
                    </div>

                ) : (
                    <div>
                        <div className="mx-auto w-16 h-16 flex items-center justify-center mb-2">
                            <img src="/icons/info.svg" alt="upload" className="size-20"/>
                        </div>
                        <p className="text-lg text-grey-500 ">
                            <span className="font-semibold">
                                Click to upload
                            </span> or drag and drop
                        </p>
                        <p className="text-lg text-grey-500">PDF (max 20 MB)</p>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};

export default FileUploader;