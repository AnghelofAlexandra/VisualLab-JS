import { ImageEditor } from "./ImageEditor.js";
import { BarChartRuster } from "./BarChartRuster.js";
import { BarChartSVG } from "./BarChartSVG.js";

const imageCanvas = document.querySelector(".image-canvas");
const dragDrop = document.querySelector(".drag-drop");
const histCanvas = document.querySelector(".histogram-canvas");
const rgbDiv = document.querySelector(".rgb-intensity-chart");

const imageEditor = new ImageEditor(imageCanvas);
const barChartRuster = new BarChartRuster(histCanvas);
const barChartSVG = new BarChartSVG(rgbDiv);

function calculateRGB(data)
{
    const RGBfileds = document.querySelectorAll(".info-field");
    const RGBvalues = new Array(3).fill(0);

    for(let i = 0; i < RGBfileds.length; i++)
    {  
        let counter = 0;
        for(let j = 0; j < data.length; j+=4)
        {
            if(data[j + i] > 0)
            {
                counter++;
            }
        }
        RGBvalues[i] = counter;

        RGBfileds[i].querySelector("input").value = counter;
    }

    barChartSVG.drawChart(RGBvalues);
}

dragDrop.addEventListener(
    "dragover",
    (e) => {
        e.preventDefault();
    }
);

dragDrop.addEventListener(
    "drop",
    (e) => {
        e.preventDefault();

        const files = e.dataTransfer.files;
        if(files.length > 0)
        {
            const file = files[0];

            const fileReader = new FileReader();

            fileReader.addEventListener(
                "load",
                () => {
                    const dataURL = fileReader.result;

                    const img = document.createElement("img");

                    img.addEventListener(
                        "load",
                        () => {
                            const context = imageCanvas.getContext("2d");

                            imageCanvas.width = img.naturalWidth;
                            imageCanvas.height = img.naturalHeight;

                            context.drawImage(img, 0, 0);

                            imageEditor.changeImage(img);

                            const imageData = context.getImageData(0, 0, imageCanvas.width, imageCanvas.height);
                            const data = imageData.data;

                            const intensityValues = new Array(256).fill(0);
                            for(let i = 0; i < data.length; i+=4)
                            {
                                const intensity = Math.round((data[i] + data[i + 1] + data[i + 2]) / 3);
                                intensityValues[intensity]++;
                            }

                            calculateRGB(data);
                            barChartRuster.drawChart(intensityValues);
                        }
                    );

                    img.addEventListener(
                        "error",
                        () => {
                            console.log("Could not load image");
                        }
                    );

                    img.src = dataURL;
                }
            );

            fileReader.addEventListener(
                "error",
                () => {
                    console.log("Could not load file");
                }
            );

            fileReader.readAsDataURL(file);
        }
    }
);

const filtersBtns = document.querySelectorAll("[data-effect]");
filtersBtns.forEach(
        btn => {
            btn.addEventListener(
                "click",
                () => {
                    imageEditor.changeEffect(btn.textContent);

                    const context = imageCanvas.getContext("2d");

                    const imageData = context.getImageData(0, 0, imageCanvas.width, imageCanvas.height);
                    const data = imageData.data;

                    const intensityValues = new Array(256).fill(0);
                    for(let i = 0; i < data.length; i+=4)
                    {
                        const intensity = Math.round((data[i] + data[i + 1] + data[i + 2]) / 3);
                        intensityValues[intensity]++;
                    }

                    calculateRGB(data);
                    barChartRuster.drawChart(intensityValues);
                }
            );
    }
);

const btnSave = document.querySelector(".download-btn");
btnSave.addEventListener(
    "click",
    () => {
        const URL = imageCanvas.toDataURL("image/png", 0);

        const a = document.createElement("a");
        a.href = URL;
        a.download = "image";
        a.click();
    }
);