type MyTitleProps = {
    title: string,
    value?: number,
    myFunction?: () => {},
    myObject?: {}
};

export const ComponentProps = ({ title, value

}: MyTitleProps) => {


    return (
        <>
            <h2>Component Props</h2>
            <p>{title} - {value}</p>
        </>
    )
}