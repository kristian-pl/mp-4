"use client";

import styled from "styled-components";
import { useState } from "react";
import Link from "next/link";

const StyledDiv=styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    background-color:#f2ead3;
    min-height: 100vh;
`;

const Title=styled.h1`
    font-size: 100px;
    margin: 0;
`;

const SubTitle=styled.h2`
    font-size: 40px;
    color: #333;
    margin: 0;
`;

const SearchInput=styled.input`
    width: 70%;
    border: 2px solid #94765f;
    border-radius: 5px;
    font-size: 30px;
`;

const SearchLink=styled(Link)`
    background-color: #a1977a;
    color: white;
    border-radius: 10px;
    font-weight: bold;
    font-size: 50px;
`;

export default function Home() {
    const[company, setCompany] = useState("");

    return(
        <StyledDiv>
            <Title> Company Logo Search </Title>
            <SubTitle> Enter a company name below for result</SubTitle>
            <SearchInput type="text" value={company} placeholder={"Company name"} onChange={(e) => setCompany(e.target.value)} />
            <SearchLink href={`/${company}`}> Search </SearchLink>
        </StyledDiv>
    );

}


