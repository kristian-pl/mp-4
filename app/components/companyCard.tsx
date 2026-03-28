import styled from "styled-components";
import {Company} from "@/app/interfaces/company";

const CompanyCardWrapper=styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 3px;
    border: 2px black solid;
    border-radius: 20px;
    width: 40%;
`;

const LogoImage = styled.img`
    width: 100px;
    height: 100px;
`;

const CompanyTitle=styled.h2`
    font-size: 45px;
    text-align: center;
    color: darkslategray;
`;

const DomainText=styled.p`
    color: #444;
    font-size: 16px;
    text-align: center;
`;

export default function CompanyCard(props:Company){
    return(
        <CompanyCardWrapper className="company-card">
            <LogoImage src={props.logo_url} alt={props.name}/>
            <CompanyTitle> {props.name} </CompanyTitle>
            <DomainText> {props.domain} </DomainText>
        </CompanyCardWrapper>
    );
}