import {useContext, useEffect, useState} from "react";
import {api_url, base_url, period_month} from "../utils/constants.ts";
import ErrorPage from "./ErrorPage.tsx";
import {useValidHero} from "../hooks/customHook.ts";
import {SWContext} from "../utils/context.ts";
import * as React from "react";

const Contact = () => {
    const {isHeroValid} = useValidHero();
    const hero = useContext(SWContext).hero;

    const [planets, setPlanets] = useState<string[]>(() => {
        const planets = JSON.parse(localStorage.getItem('planets')!);
        if (planets && ((Date.now() - planets.time) < period_month)) {
            return planets.payload;
        } else {
            return ['wait...']
        }
    });

    useEffect(() => {
        const getPlanets = async () => {
            const res = await fetch(`${base_url}/v1/planets`);
            const data: { name: string }[] = await res.json();
            const planets = data.map(item => item.name);
            setPlanets(planets);
            localStorage.setItem('planets', JSON.stringify({
                payload: planets,
                time: Date.now()
            }));
        }

        if (planets.length === 1) {
            getPlanets().then(() => console.log('Planets were loaded'));
        }
    }, [])

    const submitHandler = async (e:React.SyntheticEvent<HTMLFormElement>) => {
        try {
            e.preventDefault();
            const formData = new FormData(e.currentTarget as HTMLFormElement);
            const {firstname, lastname, planet, subject} = Object.fromEntries(formData);
            const payload = {
                "firstname": firstname,
                "lastname": lastname,
                "planet": planet,
                "message": subject,
                "hero": hero
            };
            console.log(payload);
            const res = await fetch(api_url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            })
            const data = await res.json();
            console.log(data);
        } catch (e) {
            console.log(e);
        }
    }

    return isHeroValid ? (
        <form className={`w-4/5 my-0 mx-auto rounded-[5px] bg-[#f2f2f2] p-5`}
              onSubmit={submitHandler}>
            <label className={`w-full text-danger`}>First Name
                <input className={`text-black border w-full p-3 border-[#ccc] rounded-[4px] mt-1.5 mb-4 resize-y`}
                       type="text"
                       name="firstname" placeholder="Your first name..."/>
            </label>
            <label className={`w-full text-danger`}>Last Name
                <input className={`text-black border w-full p-3 border-[#ccc] rounded-[4px] mt-1.5 mb-4 resize-y`}
                       type="text"
                       name="lastname" placeholder="Your last name..."/>
            </label>
            <label className={`w-full text-danger`}>Planet
                <select className={`border w-full text-black p-3 border-[#ccc] rounded-[4px] mt-1.5 mb-4 resize-y`}
                        name="planet">{
                    planets.map(item => <option value={item} key={item}>{item}</option>)
                }
                </select>
            </label>
            <label className={`w-full text-danger`}>Subject
                <textarea
                    className={`text-black border h-52 w-full p-3 border-[#ccc] rounded-[4px] mt-1.5 mb-4 resize-y`}
                    name="subject" placeholder="Write something..."/>
            </label>
            <button
                className={`bg-[#4CAF50] text-white py-3 px-5 border-none rounded-[4px] cursor-pointer hover:bg-[#45a049]`}
                type="submit">Submit
            </button>
        </form>
    ) : <ErrorPage/>
}

export default Contact;