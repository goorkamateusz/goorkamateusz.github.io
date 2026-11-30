export default abstract class ApiService {
    promise: Promise<unknown> | undefined;
    data: unknown;
    endpoint: string

    getData(): Promise<unknown> {
        if (!this.promise) {
            this.promise = this.loadData();
        }
        return this.promise
    }

    protected async loadData(): Promise<unknown> {
        if (!this.endpoint) {
            throw new Error("API endpoint is not configured.");
        }

        const response = await fetch(this.endpoint);
        return this.setData(response);
    }

    protected processData(response: Response): unknown | Promise<unknown> {
        return response.json()
    }

    protected async setData(response: Response): Promise<unknown> {
        if (response.ok) {
            this.data = await this.processData(response);
            return this.data;
        }
        throw response;
    }
}