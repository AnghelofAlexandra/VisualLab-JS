export class BarChartSVG
{
    #svgNS = "http://www.w3.org/2000/svg";
    #svg;

    /**
     * 
     * @param {HTMLDivElement} divElem 
     */
    constructor(divElem)
    {
        this.#svg = document.createElementNS(this.#svgNS, "svg");
        this.#svg.classList.add("svg");

        divElem.appendChild(this.#svg);
    }

    /**
     * 
     * @param {Array<number>} values 
     */
    drawChart(values)
    {
        this.#svg.replaceChildren();

        const labels = new Array(3);
        labels[0] = "R";
        labels[1] = "G";
        labels[2] = "B";

        const maxValue = Math.max(...values);
        const scaleFactor = this.#svg.clientHeight / maxValue;
        const barWidth = this.#svg.clientWidth / values.length;
        for(let i = 0; i < values.length; i++)
        {
            const barHeight = values[i] * scaleFactor * 0.9;
            
            const barX = i * barWidth;
            const barY = this.#svg.clientHeight - barHeight;

            const rect = document.createElementNS(this.#svgNS, "rect");
            rect.setAttribute("x", barX + barWidth / 4);
            rect.setAttribute("y", barY);
            rect.setAttribute("width", barWidth / 2);
            rect.setAttribute("height", barHeight);

            rect.style.fill = "#FF5722";

            this.#svg.appendChild(rect);

            const text = document.createElementNS(this.#svgNS, "text");
            
            text.textContent = labels[i];
            text.setAttribute("text-anchor", "middle");
            text.setAttribute("x", barX + barWidth / 2);
            text.setAttribute("y", barY + 20);

            this.#svg.appendChild(text);
        }
    }
}