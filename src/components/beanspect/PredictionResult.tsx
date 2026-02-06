import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { PredictionResponse } from "@/services/api";

interface PredictionResultProps {
    data: PredictionResponse;
}

export const PredictionResult: React.FC<PredictionResultProps> = ({ data }) => {
    const { prediction, origin } = data;

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>AI Analysis Result</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-secondary/20 rounded-lg">
                        <div>
                            <p className="text-sm text-gray-500">Identified Species</p>
                            <h3 className="text-2xl font-bold capitalize text-primary">
                                {prediction.species}
                            </h3>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-500">Confidence</p>
                            <p className="text-xl font-semibold">
                                {(prediction.confidence * 100).toFixed(1)}%
                            </p>
                        </div>
                    </div>

                    <div>
                        <p className="text-sm font-medium mb-2">Other Possibilities:</p>
                        <div className="space-y-2">
                            {prediction.all_predictions.map((p) => (
                                <div key={p.class} className="flex justify-between text-sm">
                                    <span className="capitalize text-gray-600">{p.class}</span>
                                    <span className="text-gray-400">{(p.confidence * 100).toFixed(1)}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {origin && (
                <Card>
                    <CardHeader>
                        <CardTitle>Origin & Characteristics</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-gray-500">Common Name</p>
                                <p className="font-medium">{origin.common_name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Scientific Name</p>
                                <p className="italic">{origin.scientific_name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Region</p>
                                <p className="font-medium">{origin.region}, {origin.country}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Caffeine Level</p>
                                <p className="font-medium">{origin.caffeine_level}</p>
                            </div>
                        </div>
                        <div className="pt-2">
                            <p className="text-sm text-gray-500 mb-1">Taste Profile</p>
                            <p className="text-sm italic text-gray-600 bg-gray-50 p-3 rounded-md">
                                "{origin.taste_profile}"
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Description</p>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                {origin.description}
                            </p>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};
