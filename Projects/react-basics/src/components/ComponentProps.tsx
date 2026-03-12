type MyTitleProps = {
    title: string,
    value?: number,
    myFunction?: () => {},
    myObject?: {}
};

// Trying the sintax
interface User {
    name: string;
    email: string;
    age: number;
    isMember: boolean;
}

const user: User = {
    name: "Daniel",
    email: "daniel@gmail.com",
    age: 29,
    isMember: true
}


export const ComponentProps = ({ title, value

}: MyTitleProps) => {


    return (
        <>
            <h2>Component Props</h2>
            <p>{title} - {value}</p>
        </>
    )
}