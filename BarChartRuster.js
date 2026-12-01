export class BarChartRuster
{
    #canvas;

    constructor(canvas)
    {
        this.#canvas = canvas;
    }

    /**
     * 
     * @param {Array<number>} values 
     */
    drawChart(values)
    {
        this.#canvas.width = this.#canvas.clientWidth;
        this.#canvas.heigth = this.#canvas.clientHeight;

        const context = this.#canvas.getContext("2d");

        const maxValue = Math.max(...values);
        const scaleFactor = this.#canvas.heigth / maxValue;
        const barWidth = this.#canvas.width / values.length;
        for(let i = 0; i < values.length; i++)
        {
            const barHeight = values[i] * scaleFactor * 0.9;

            const barX = i * barWidth;
            const barY = this.#canvas.heigth - barHeight;

            context.fillStyle = "#FF5722";
            context.fillRect(
                barX - barWidth / 4,
                barY,
                barWidth / 2,
                barHeight
            );
        }
    }
}