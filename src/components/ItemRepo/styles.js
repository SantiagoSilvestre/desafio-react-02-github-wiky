import styled from "styled-components";

export const IntemContainer = styled.div`
    width: 80%;

    h3 {
        font-size: 32px;
        color: #E1E4E8;
    }

    p {
        font-size: 12px;
        color: #E1E4E860;
        margin-top: 20px;
    }

    .remove {
        color: #FF0000;
        margin-top: 20px;
        background-color: transparent;
        padding: 5px 10px;

        // background-color: 1px solid #ccc;

        border: 1px solid #ccc;
        border-radius: 25px;

        margin: 10px 0 10px 0px;

        &:hover {
            background-color: #FF000060; 
            color: white;
            cursor: pointer;
    }
     
    }

    hr { 
        color: #E1E4E860;
        margin: 20px 0;
    }
`;