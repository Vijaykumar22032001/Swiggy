import { useEffect, useState } from "react";

const useRestaurantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetch(
          `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=13.0090951&lng=77.650959&restaurantId=${resId}&catalog_qa=undefined&submitAction=ENTER`
        );

        const json = await data.json();
        setResInfo(json.data);
      } catch (error) {
        console.error("Error fetching restaurant menu:", error);
        // Optionally set an error state here
      }
    };

    fetchData();
  }, [resId]);

  return resInfo;
};
export default useRestaurantMenu;
