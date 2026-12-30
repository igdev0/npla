import {useEffect, useState} from "react";
import Image from "next/image";

export default function Preview({file, alt = ""}: { file: File, alt?: string }) {
    const [url] = useState(() => URL.createObjectURL(file));
    useEffect(() => {
        return () => URL.revokeObjectURL(url)
    }, [file, url])

    return url ? <Image src={url} alt={alt} width={100} height={100}/> : null
}