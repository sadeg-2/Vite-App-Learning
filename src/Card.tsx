import type { ReactNode } from "react"

export function Card(prop:{children?:ReactNode,s?:Record<string,any>}){

    return (
        <div style={
                {
                    padding:"24px 36px",
                    border:"1px solid #cf9494ff",
                    borderRadius:"8px",
                    margin:"10px 10px",
                    ...prop.s
                }
            }>
                <h1>Details Card</h1>
                <br />
                {prop.children}

        </div>
    );
}