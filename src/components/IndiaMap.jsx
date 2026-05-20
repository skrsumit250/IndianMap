import { useEffect, useState } from "react";
import { MapContainer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function IndiaMap() {

  const [stateData, setStateData] = useState(null);
  const [districtData, setDistrictData] = useState(null);

  // Load State Data
  useEffect(() => {

    fetch("data/india_state.json")
      .then((res) => res.json())
      .then((data) => {
        setStateData(data);
      })
      .catch((err) => {
        console.error("State JSON Error:", err);
      });

  }, []);

  // Load District Data
  useEffect(() => {

    fetch("data/india_district.json")
      .then((res) => res.json())
      .then((data) => {
        setDistrictData(data);
      })
      .catch((err) => {
        console.error("District JSON Error:", err);
      });

  }, []);

  // District Hover Events
  const onEachDistrict = (feature, layer) => {

    const districtName = feature.properties.NAME_2;
    const stateName = feature.properties.NAME_1;

    layer.on({

      mouseover: (e) => {

        layer.bindTooltip(
          `${districtName}, ${stateName}`,
          {
            sticky: true,
            direction: "top",
          }
        ).openTooltip();

        e.target.setStyle({
          color: "#000",
          weight: 1.5,
          fillColor: "#f97316",
          fillOpacity: 0.4,
        });
      },

      mouseout: (e) => {

        e.target.setStyle({
          color: "#2563eb",
          weight: 0.7,
          fillOpacity: 0,
        });
      },
    });
  };

  // District Boundary Style
  const districtStyle = {
    color: "#2563eb",
    weight: 0.7,
    fillOpacity: 0,
  };

  // State Boundary Style
  const stateStyle = {
    color: "#000",
    weight: 2.5,
    fillOpacity: 0,
  };

  return (
    <MapContainer
      center={[22.9734, 78.6569]}
      zoom={5}
      style={{
        height: "100vh",
        width: "100%",
        backgroundColor: "white",
      }}
      zoomControl={true}
    >

      {/* District Boundaries */}
      {districtData && (
        <GeoJSON
          data={districtData}
          style={districtStyle}
          onEachFeature={onEachDistrict}
        />
      )}

      {/* State Boundaries */}
      {stateData && (
        <GeoJSON
          data={stateData}
          style={stateStyle}
          interactive={false}
        />
      )}

    </MapContainer>
  );
}