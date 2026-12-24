"use client";
import data from "../public/data/babine-lake.geojson"
import '@d3-maps/react/style.css'
import { MapBase, MapFeatures } from '@d3-maps/react'

export default function BabineMap() {
    return (    
    <MapBase>
        <MapFeatures data={data} />
    </MapBase>
    )
}