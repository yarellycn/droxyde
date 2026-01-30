export default function Input({placeholder, type}: {placeholder: string, type: string}) {
    return (
        <input type={type} placeholder={placeholder} className="w-full h-11 rounded-md pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"></input>
    )
}