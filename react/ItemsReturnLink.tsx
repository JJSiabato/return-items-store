import { FC } from 'react';

interface RenderProps {
    name: string;
    path: string;
}

interface Props {
    render: (paths: RenderProps[]) => any;
    intl: any;
}

const ItemsReturnLink: FC<Props> = ({ render }: Props) =>

    render([
        {
            name: "Return Items Amir",
            path: '/return-items',
        },
    ]);

export default ItemsReturnLink;
