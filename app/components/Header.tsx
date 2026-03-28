"use client";

import styled from "styled-components";
import Link from "next/link";

const HeaderWrapper = styled.header`
    width: 100%;
    background-color: #edccbe;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const Title = styled.h1`
    margin: 0;
    font-size: 40px;
`;

const HomeLink = styled(Link)`
    font-weight: bold;
    font-size: 20px;
`;

export default function Header() {
    return (
        <HeaderWrapper>
            <Title>Logo Search</Title>
            <HomeLink href="/">Home</HomeLink>
        </HeaderWrapper>
    );
}