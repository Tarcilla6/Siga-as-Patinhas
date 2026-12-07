import React from "react";
import {Xmark} from "iconoir-react";

interface ErrorAlertProps {
    message: string | null;
    onClose?: () => void;
}

const ErrorAlert: React.FC<ErrorAlertProps> = ({
                                                   message,
                                                   onClose,
                                               }) => {
    if (!message) return null;

    return (
        <div
            role="alert"
            className="mb-5 flex items-start gap-3 rounded-2xl
            border border-red-200 bg-red-50 p-4 shadow-sm
            animate-in fade-in duration-300"
        >
            <div className="flex h-9 w-9 shrink-0 items-center
            justify-center rounded-full bg-red-100 text-red-700
            font-bold text-lg">
                !
            </div>

            <div className="flex-1">
                <p className="font-bold text-red-900 text-sm">
                    Não foi possível realizar a operação
                </p>

                <p className="mt-1 text-sm text-red-800">
                    {message}
                </p>
            </div>

            {onClose && (
                <button
                    type="button"
                    onClick={onClose}
                    className="text-red-700 hover:text-red-900"
                    aria-label="Fechar aviso"
                >
                    <Xmark className="w-5 h-5"/>
                </button>
            )}
        </div>
    );
};

export default ErrorAlert;