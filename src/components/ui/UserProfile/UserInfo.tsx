import type { IUser } from '../../../shared/types/user';

export const UserInfo = ({ name, country, years }: IUser) => {
    return (
        <>
            <h3>{name}</h3>
            <p>Country: {country}</p>
            <p>years: {years}</p>
        </>
    );
};
