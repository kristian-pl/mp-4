"use client";

import { useParams} from "next/navigation";
import useSWR from "swr";
import styled from "styled-components";

import CompanyCard from "../components/companyCard";
import {Company} from "@/app/interfaces/company"

const CompanyContentWrapper = styled.main`
    width: 80vw;
    margin: 0 auto;
    background-color: #eab676;
    border-radius: 10px;
`;

const CompanyName=styled.h1`
    color:darkslateblue;
    font-size: 50px;
    text-align: center;
`;

const CompanyCardsContainer = styled.div`
    display: flex;
    flex-flow: row wrap;
    border: #6e5029  10px solid;
    border-radius: 30px;
    gap: 20px;
    align-items: center;
    justify-content: center;
`;


export default function CompanyPage() {
    const params=useParams();
    const{data,error}=useSWR(
        `/api/getCompanyData?company=${params.company}`,
        (url)=>fetch(url).then((res)=>res.json())
    );

    if(error) return <div>Failed to load</div>
    if(!data) return <div>Loading...</div>;

    if(data.length ===0){
        return(
            <CompanyContentWrapper>
                <CompanyName> {params.company} </CompanyName>
                <p> No results found </p>
            </CompanyContentWrapper>
        );
    }

    return(
        <CompanyContentWrapper>
            <CompanyName> {params.company} </CompanyName>
            <CompanyCardsContainer>
                {
                    data.map((company: Company, i: number) =>
                        (
                            <CompanyCard
                                key={i}
                                name={company.name}
                                domain={company.domain}
                                logo_url={company.logo_url}
                            />
                        )
                    )
                }
            </CompanyCardsContainer>
        </CompanyContentWrapper>
    );
}